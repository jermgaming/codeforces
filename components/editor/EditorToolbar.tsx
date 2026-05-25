"use client";

interface Props {
  isRunning: boolean;
  onRun: () => void;
}

export default function EditorToolbar({ isRunning, onRun }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-lc-bg-secondary border-b border-lc-border">
      <div className="flex items-center gap-2">
        <span className="text-xs text-lc-text-secondary flex items-center gap-1">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          JavaScript
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onRun}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm bg-lc-bg-tertiary hover:bg-lc-border text-lc-green rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
              </svg>
              Running...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Run Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}
