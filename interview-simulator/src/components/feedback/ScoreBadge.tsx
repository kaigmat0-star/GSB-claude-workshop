interface ScoreBadgeProps {
  score: number;
}

function getScoreColor(score: number) {
  if (score >= 8) return { ring: 'text-green-500', bg: 'bg-green-50', text: 'text-green-700' };
  if (score >= 5) return { ring: 'text-yellow-500', bg: 'bg-yellow-50', text: 'text-yellow-700' };
  return { ring: 'text-red-500', bg: 'bg-red-50', text: 'text-red-700' };
}

export default function ScoreBadge({ score }: ScoreBadgeProps) {
  const colors = getScoreColor(score);

  return (
    <div className={`inline-flex flex-col items-center justify-center w-24 h-24 rounded-full ${colors.bg}`}>
      <span className={`text-3xl font-bold ${colors.text}`}>{score}</span>
      <span className="text-xs text-gray-500">out of 10</span>
    </div>
  );
}
