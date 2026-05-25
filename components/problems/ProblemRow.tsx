import Link from "next/link";
import { Problem } from "@/lib/problem";
import DifficultyBadge from "./DifficultyBadge";

interface Props {
  problem: Problem;
}

export default function ProblemRow({ problem }: Props) {
  return (
    <Link
      href={`/problems/${problem.id}`}
      className="flex items-center px-6 py-3 hover:bg-lc-bg-tertiary transition-colors group"
    >
      <div className="flex-1 flex items-center gap-4">
        <svg
          className="w-5 h-5 text-lc-green shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="text-sm group-hover:text-white transition-colors">
          {problem.title}
        </span>
      </div>
      <DifficultyBadge difficulty={problem.difficulty} />
    </Link>
  );
}
