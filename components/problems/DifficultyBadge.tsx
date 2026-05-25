import { Difficulty } from "@/lib/problem";

interface Props {
  difficulty: Difficulty;
}

const colors: Record<Difficulty, string> = {
  Easy: "text-lc-green bg-lc-green-bg",
  Medium: "text-lc-yellow bg-lc-yellow-bg",
  Hard: "text-lc-red bg-lc-red-bg",
};

export default function DifficultyBadge({ difficulty }: Props) {
  return (
    <span
      className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${colors[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}
