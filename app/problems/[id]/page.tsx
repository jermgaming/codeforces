"use client";

import { useReducer, useCallback, useEffect } from "react";
import { useParams } from "next/navigation";
import { getProblemById } from "@/data/problems";
import ProblemDescription from "@/components/problems/ProblemDescription";
import CodeEditor from "@/components/editor/CodeEditor";
import EditorToolbar from "@/components/editor/EditorToolbar";
import TestCaseTabs from "@/components/problems/TestCaseTabs";
import ResizableSplitPane from "@/components/layout/ResizableSplitPane";
import { JudgeResponse } from "@/lib/judge/types";

interface State {
  code: string;
  results: JudgeResponse | null;
  isRunning: boolean;
  splitWidth: number;
}

type Action =
  | { type: "SET_CODE"; payload: string }
  | { type: "SET_RESULTS"; payload: JudgeResponse | null }
  | { type: "SET_RUNNING"; payload: boolean }
  | { type: "SET_SPLIT_WIDTH"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CODE":
      return { ...state, code: action.payload };
    case "SET_RESULTS":
      return { ...state, results: action.payload };
    case "SET_RUNNING":
      return { ...state, isRunning: action.payload };
    case "SET_SPLIT_WIDTH":
      return { ...state, splitWidth: action.payload };
    default:
      return state;
  }
}

export default function ProblemDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const problem = getProblemById(id);

  const [state, dispatch] = useReducer(reducer, {
    code: "",
    results: null,
    isRunning: false,
    splitWidth: 540,
  });

  useEffect(() => {
    if (problem) {
      dispatch({ type: "SET_CODE", payload: problem.starterCode });
      const w = typeof window !== "undefined" ? window.innerWidth : 1200;
      dispatch({ type: "SET_SPLIT_WIDTH", payload: Math.floor(w * 0.45) });
    }
  }, [problem]);

  const handleRun = useCallback(async () => {
    if (!problem) return;
    dispatch({ type: "SET_RUNNING", payload: true });
    dispatch({ type: "SET_RESULTS", payload: null });

    try {
      const res = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: state.code,
          testCases: problem.testCases,
        }),
      });

      const data: JudgeResponse = await res.json();
      dispatch({ type: "SET_RESULTS", payload: data });
    } catch {
      dispatch({
        type: "SET_RESULTS",
        payload: {
          results: [],
          consoleLogs: [],
          allPassed: false,
          error: "Network error. Please try again.",
        },
      });
    } finally {
      dispatch({ type: "SET_RUNNING", payload: false });
    }
  }, [state.code, problem]);

  if (!problem) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-3.5rem)]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-lc-text-secondary mb-2">404</h1>
          <p className="text-lc-text-secondary">Problem not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <div
        className="overflow-y-auto overflow-x-hidden shrink-0 border-r border-lc-border bg-lc-bg"
        style={{ width: state.splitWidth }}
      >
        <ProblemDescription problem={problem} />
      </div>

      <ResizableSplitPane
        leftWidth={state.splitWidth}
        onResize={(w) => dispatch({ type: "SET_SPLIT_WIDTH", payload: w })}
      />

      <div className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
        <EditorToolbar isRunning={state.isRunning} onRun={handleRun} />
        <CodeEditor
          value={state.code}
          onChange={(v) => dispatch({ type: "SET_CODE", payload: v })}
        />
        <div className="h-[40%] shrink-0">
          <TestCaseTabs
            testCases={problem.testCases}
            results={state.results}
            isRunning={state.isRunning}
          />
        </div>
      </div>
    </div>
  );
}
