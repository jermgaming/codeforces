import { Problem } from "@/lib/problem";
import DifficultyBadge from "./DifficultyBadge";

interface Props {
  problem: Problem;
}

export default function ProblemDescription({ problem }: Props) {
  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-xl font-semibold">{problem.title}</h1>
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      <div className="prose prose-invert prose-sm max-w-none space-y-4">
        <div className="text-sm leading-relaxed text-lc-text whitespace-pre-wrap">
          {problem.description}
        </div>

        {problem.examples.map((ex, i) => (
          <div key={i}>
            <h3 className="text-sm font-semibold mb-2">Example {i + 1}:</h3>
            <div className="bg-lc-bg-tertiary rounded-md p-3 font-mono text-sm">
              <div className="mb-1">
                <span className="text-lc-text-secondary">Input: </span>
                <span>{ex.input}</span>
              </div>
              <div className="mb-1">
                <span className="text-lc-text-secondary">Output: </span>
                <span>{ex.output}</span>
              </div>
              {ex.explanation && (
                <div>
                  <span className="text-lc-text-secondary">Explanation: </span>
                  <span>{ex.explanation}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-semibold mb-2">Constraints:</h3>
          <ul className="list-disc list-inside text-sm text-lc-text space-y-1">
            {problem.constraints.map((c, i) => (
              <li key={i} className="font-mono text-xs">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
