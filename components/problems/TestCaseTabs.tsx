"use client";

import { JudgeResponse, TestResult } from "@/lib/judge/types";
import { TestCase } from "@/lib/problem";
import { useState } from "react";

interface Props {
  testCases: TestCase[];
  results: JudgeResponse | null;
  isRunning: boolean;
}

export default function TestCaseTabs({ testCases, results, isRunning }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const activeResult = results?.results[activeTab] ?? null;

  const allPassed =
    results && results.results.length > 0 && results.allPassed;
  const hasRun = results !== null;

  return (
    <div className="border-t border-lc-border bg-lc-bg">
      <div className="flex items-center border-b border-lc-border">
        <div className="flex">
          {testCases.map((tc, i) => {
            const result = results?.results[i];
            const isPassed = result?.passed;
            const isFailed = result && !result.passed;
            return (
              <button
                key={tc.id}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  activeTab === i
                    ? "text-white border-b-2 border-white bg-lc-bg-tertiary"
                    : "text-lc-text-secondary hover:text-white"
                }`}
              >
                {isPassed && (
                  <svg className="w-3.5 h-3.5 text-lc-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {isFailed && (
                  <svg className="w-3.5 h-3.5 text-lc-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                Case {i + 1}
              </button>
            );
          })}
        </div>
        <div className="ml-auto pr-4">
          {isRunning && (
            <span className="text-xs text-lc-yellow">Running...</span>
          )}
          {!isRunning && hasRun && allPassed && (
            <span className="text-xs text-lc-green font-medium flex items-center gap-1">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Accepted
            </span>
          )}
          {!isRunning && hasRun && !allPassed && (
            <span className="text-xs text-lc-red font-medium">
              Wrong Answer
            </span>
          )}
        </div>
      </div>

      <div className="p-4 text-sm">
        {!hasRun && !isRunning && (
          <p className="text-lc-text-secondary text-xs">
            Click &quot;Run Code&quot; to test your solution against the test cases.
          </p>
        )}

        {activeResult && (
          <div className="space-y-3">
            <div>
              <div className="text-xs text-lc-text-secondary mb-1">Input:</div>
              <div className="bg-lc-bg-tertiary rounded p-2 font-mono text-xs">
                {JSON.stringify(activeResult.input, null, 0)}
              </div>
            </div>
            <div>
              <div className="text-xs text-lc-text-secondary mb-1">Expected:</div>
              <div className="bg-lc-bg-tertiary rounded p-2 font-mono text-xs text-lc-green">
                {JSON.stringify(activeResult.expected, null, 0)}
              </div>
            </div>
            <div>
              <div className="text-xs text-lc-text-secondary mb-1">Output:</div>
              <div
                className={`bg-lc-bg-tertiary rounded p-2 font-mono text-xs ${
                  activeResult.passed ? "text-lc-green" : "text-lc-red"
                }`}
              >
                {activeResult.error
                  ? activeResult.error
                  : JSON.stringify(activeResult.actual, null, 0)}
              </div>
            </div>
            {activeResult.error && (
              <div className="bg-lc-red-bg border border-lc-red rounded p-2 text-xs text-lc-red font-mono">
                {activeResult.error}
              </div>
            )}
          </div>
        )}

        {results && results.consoleLogs.length > 0 && (
          <div className="mt-4">
            <div className="text-xs text-lc-text-secondary mb-1">Console:</div>
            <div className="bg-lc-bg-tertiary rounded p-2 font-mono text-xs max-h-32 overflow-y-auto">
              {results.consoleLogs.map((log, i) => (
                <div key={i} className="text-lc-text">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
