import { Problem } from "@/lib/problem";
import ProblemRow from "./ProblemRow";

interface Props {
  problems: Problem[];
}

export default function ProblemList({ problems }: Props) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center px-6 py-3 text-xs font-medium text-lc-text-secondary uppercase tracking-wider border-b border-lc-border bg-lc-bg-secondary">
        <div className="flex-1">Status</div>
        <div className="flex-1">Title</div>
        <div>Difficulty</div>
      </div>
      <div className="divide-y divide-lc-border">
        {problems.map((problem) => (
          <ProblemRow key={problem.id} problem={problem} />
        ))}
      </div>
    </div>
  );
}
