import type { ICodeRunnerService } from '@/services/CodeRunnerService';
import type { RunResult } from '@/services/types';

const BASE = 'https://ce.judge0.com';

// Language IDs verified against GET https://ce.judge0.com/languages
const LANG_ID: Record<string, number> = {
  python: 100, // Python 3.12.5
  javascript: 93, // Node.js 18.15.0
  typescript: 94, // TypeScript 5.0.3
  php: 68, // PHP 7.4.1
  dart: 90, // Dart 2.19.2
};

const MAX_SUBMIT_ATTEMPTS = 3; // retry on transient errors
const MAX_POLLS = 10;

function sleep(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

// Parse Judge0 JSON error body into a readable string.
// Handles both validation format: {"field": ["msg"]}
// and general format: {"error": "message"} / {"message": "..."}
function parseJudge0Error(body: string): string {
  try {
    const json = JSON.parse(body);
    if (json.error) return String(json.error);
    if (json.message) return String(json.message);
    // Validation error map: { field: [errorMessages] }
    const parts: string[] = [];
    for (const [key, val] of Object.entries(json)) {
      if (Array.isArray(val))
        parts.push(...val.map((v: unknown) => `${key}: ${v}`));
      else parts.push(`${key}: ${val}`);
    }
    return parts.join(', ') || body;
  } catch {
    return body;
  }
}

// Human-readable hint for specific HTTP status codes from Judge0 / CDN.
function statusHint(status: number): string {
  if (status === 400)
    return 'The request was rejected. This may be a transient server or network issue — retrying…';
  if (status === 422)
    return 'Validation error: make sure your code is not empty.';
  if (status === 429)
    return 'Rate limit reached. Wait a few seconds before trying again.';
  if (status >= 500)
    return 'The code execution service is temporarily unavailable. Try again in a moment.';
  return '';
}

export class Judge0CodeRunner implements ICodeRunnerService {
  async run(
    language: string,
    source: string,
    expectedOutput?: string,
    stdin = '',
  ): Promise<RunResult> {
    // ── Input validation ─────────────────────────────────────────────────
    const langId = LANG_ID[language.toLowerCase()];
    if (!langId) {
      return {
        stdout: '',
        stderr: `Language "${language}" is not supported yet.`,
        exitCode: -1,
      };
    }

    if (!source.trim()) {
      return {
        stdout: '',
        stderr: 'Write some code first!',
        exitCode: -1,
      };
    }

    // ── Step 1: Submit with retry ─────────────────────────────────────────
    const submitBody = JSON.stringify({
      source_code: source,
      language_id: langId,
      stdin: stdin || '',
    });

    let submitRes: Response | null = null;
    let lastSubmitError: RunResult | null = null;

    for (let attempt = 0; attempt < MAX_SUBMIT_ATTEMPTS; attempt++) {
      if (attempt > 0) {
        // On 429 wait longer; on other errors wait 2s per retry
        const wait = submitRes?.status === 429 ? 5000 : 2000 * attempt;
        await sleep(wait);
      }

      try {
        submitRes = await fetch(`${BASE}/submissions?base64_encoded=false`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: submitBody,
        });

        if (submitRes.status === 201) {
          lastSubmitError = null;
          break; // success
        }

        const rawBody = await submitRes.text().catch(() => '');
        const detail = rawBody ? parseJudge0Error(rawBody) : '';
        const hint = statusHint(submitRes.status);

        // 422 = validation error (bad language id, empty code) — don't retry
        if (submitRes.status === 422) {
          return {
            stdout: '',
            stderr: [
              `Submission rejected (HTTP 422).`,
              hint,
              detail ? `Details: ${detail}` : '',
            ]
              .filter(Boolean)
              .join('\n'),
            exitCode: -1,
          };
        }

        lastSubmitError = {
          stdout: '',
          stderr: [
            `Submission failed (HTTP ${submitRes.status})${
              attempt < MAX_SUBMIT_ATTEMPTS - 1 ? ' — retrying…' : '.'
            }`,
            hint,
            detail ? `Server: ${detail}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
          exitCode: -1,
        };
      } catch (err: any) {
        lastSubmitError = {
          stdout: '',
          stderr: `Network error: ${
            err?.message ?? 'Check your connection and try again.'
          }`,
          exitCode: -1,
        };
      }
    }

    if (lastSubmitError) return lastSubmitError;
    if (!submitRes || submitRes.status !== 201) {
      return {
        stdout: '',
        stderr: 'Submission failed. Please try again.',
        exitCode: -1,
      };
    }

    // ── Step 2: Parse submission token ───────────────────────────────────
    let token: string;
    try {
      const data = (await submitRes.json()) as { token?: string };
      if (!data.token) throw new Error('No execution token received.');
      token = data.token;
    } catch (err: any) {
      return {
        stdout: '',
        stderr: `Failed to start execution: ${
          err?.message ?? 'Unexpected server response.'
        }`,
        exitCode: -1,
      };
    }

    // ── Step 3: Poll for result ───────────────────────────────────────────
    for (let i = 0; i < MAX_POLLS; i++) {
      // 500 ms on first check (simple code is usually done), 800 ms after
      await sleep(i === 0 ? 500 : 800);

      let pollRes: Response;
      try {
        pollRes = await fetch(
          `${BASE}/submissions/${token}?base64_encoded=false`,
          { headers: { Accept: 'application/json' } },
        );
      } catch (err: any) {
        return {
          stdout: '',
          stderr: `Network error while fetching result: ${
            err?.message ?? 'Try again.'
          }`,
          exitCode: -1,
        };
      }

      if (!pollRes.ok) {
        const hint = statusHint(pollRes.status);
        return {
          stdout: '',
          stderr: [`Failed to fetch result (HTTP ${pollRes.status}).`, hint]
            .filter(Boolean)
            .join('\n'),
          exitCode: -1,
        };
      }

      let data: any;
      try {
        data = await pollRes.json();
      } catch {
        return {
          stdout: '',
          stderr: 'Could not read execution result. Try again.',
          exitCode: -1,
        };
      }

      const statusId: number = data.status?.id ?? 0;
      if (statusId <= 2) continue; // 1 = In Queue, 2 = Processing

      const stdout: string = (data.stdout ?? '').replace(/\n$/, ''); // trim trailing newline
      const stderr: string = data.compile_output || data.stderr || '';

      const passed =
        expectedOutput !== undefined
          ? stdout.trim() === expectedOutput.trim()
          : undefined;

      return { stdout, stderr, exitCode: statusId === 3 ? 0 : 1, passed };
    }

    return {
      stdout: '',
      stderr:
        'Execution timed out. Your code may have an infinite loop or be taking too long.',
      exitCode: -1,
    };
  }
}
