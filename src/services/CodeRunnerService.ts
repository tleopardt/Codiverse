import type { RunResult } from './types';

export interface ICodeRunnerService {
  run(
    language: string,
    source: string,
    expectedOutput?: string,
    stdin?: string,
  ): Promise<RunResult>;
}
