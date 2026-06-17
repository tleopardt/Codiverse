import type { ICodeRunnerService } from '@/services/CodeRunnerService';
import type { RunResult } from '@/services/types';

const BASE = 'https://wandbox.org/api/compile.json';

// Compiler names verified against GET https://wandbox.org/api/list.json
const COMPILER: Record<string, { compiler: string; ext: string }> = {
  python: { compiler: 'cpython-3.14.0', ext: 'py' },
  javascript: { compiler: 'nodejs-20.17.0', ext: 'js' },
  typescript: { compiler: 'typescript-5.6.2', ext: 'ts' },
  php: { compiler: 'php-8.3.12', ext: 'php' },
  swift: { compiler: 'swift-6.0.1', ext: 'swift' },
  rust: { compiler: 'rust-1.82.0', ext: 'rs' },
  go: { compiler: 'go-1.23.2', ext: 'go' },
  java: { compiler: 'openjdk-jdk-22+36', ext: 'java' },
};

interface WandboxResponse {
  program_output?: string;
  compiler_error?: string;
  program_error?: string;
  status?: string;
}

export class WandboxCodeRunner implements ICodeRunnerService {
  async run(
    language: string,
    source: string,
    expectedOutput?: string,
  ): Promise<RunResult> {
    const lang = language.toLowerCase();
    const def = COMPILER[lang];

    if (!def) {
      return {
        stdout: '',
        stderr: `"${language}" is not supported yet. Supported: ${Object.keys(
          COMPILER,
        ).join(', ')}.`,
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

    let res: Response;
    try {
      res = await fetch(BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ compiler: def.compiler, code: source }),
      });
    } catch (err: any) {
      return {
        stdout: '',
        stderr: `Network error: ${
          err?.message ?? 'Check your connection and try again.'
        }`,
        exitCode: -1,
      };
    }

    if (!res.ok) {
      return {
        stdout: '',
        stderr: `Execution service unavailable (HTTP ${res.status}). Try again in a moment.`,
        exitCode: -1,
      };
    }

    let data: WandboxResponse;
    try {
      data = await res.json();
    } catch {
      return {
        stdout: '',
        stderr: 'Could not read execution result. Try again.',
        exitCode: -1,
      };
    }

    const stdout = (data.program_output ?? '').replace(/\n$/, '');
    const stderr = data.compiler_error || data.program_error || '';
    const exitCode = parseInt(data.status ?? '0', 10);

    const passed =
      expectedOutput !== undefined
        ? stdout.trim() === expectedOutput.trim()
        : undefined;

    return { stdout, stderr, exitCode, passed };
  }
}
