export interface JudgeRequest {
  code: string;
  testCases: {
    id: string;
    input: unknown[];
    expected: unknown;
  }[];
}

export interface TestResult {
  caseId: string;
  passed: boolean;
  input: unknown[];
  expected: unknown;
  actual: unknown | undefined;
  error: string | null;
}

export interface JudgeResponse {
  results: TestResult[];
  consoleLogs: string[];
  allPassed: boolean;
  error: string | null;
}
