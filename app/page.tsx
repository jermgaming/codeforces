import { getProblems } from "@/data/problems";
import ProblemList from "@/components/problems/ProblemList";

export default function Home() {
  const problems = getProblems();

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-6 mb-6">
        <h1 className="text-2xl font-semibold mb-1">Problems</h1>
        <p className="text-sm text-lc-text-secondary">
          Sharpen your coding skills with our curated problem set.
        </p>
      </div>
      <ProblemList problems={problems} />
    </div>
  );
}
