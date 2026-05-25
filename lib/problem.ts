export type Difficulty = "Easy" | "Medium" | "Hard";

export interface TestCase {
  id: string;
  input: unknown[];
  expected: unknown;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  examples: Example[];
  constraints: string[];
  starterCode: string;
  testCases: TestCase[];
}
