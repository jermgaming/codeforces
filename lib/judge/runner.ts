import { executeSandboxed } from "./sandbox";
import type { JudgeResponse, TestResult } from "./types";

export function runTestCases(
  code: string,
  testCases: { id: string; input: unknown[]; expected: unknown }[]
): JudgeResponse {
  const results: TestResult[] = [];
  const consoleLogs: string[] = [];

  for (const tc of testCases) {
    const { logs, error, result } = executeSandboxed(code, tc.input);
    consoleLogs.push(...logs);

    if (error) {
      results.push({
        caseId: tc.id,
        passed: false,
        input: tc.input,
        expected: tc.expected,
        actual: undefined,
        error,
      });
      continue;
    }

    try {
      const passed = deepEqual(result, tc.expected);
      results.push({
        caseId: tc.id,
        passed,
        input: tc.input,
        expected: tc.expected,
        actual: result,
        error: null,
      });
    } catch (e: unknown) {
      results.push({
        caseId: tc.id,
        passed: false,
        input: tc.input,
        expected: tc.expected,
        actual: result,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  }

  return {
    results,
    consoleLogs: [...new Set(consoleLogs)],
    allPassed: results.every((r) => r.passed),
    error: null,
  };
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  if (a === null || b === null) return false;
  if (a === undefined || b === undefined) return false;

  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }

  if (typeof a === "object" && typeof b === "object") {
    const keysA = Object.keys(a as object);
    const keysB = Object.keys(b as object);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
  }

  return false;
}
