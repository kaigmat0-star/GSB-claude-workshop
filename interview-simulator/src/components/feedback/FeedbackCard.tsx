import Card from '@/components/ui/Card';

interface FeedbackCardProps {
  type: 'strengths' | 'improvements';
  items: string[];
}

const config = {
  strengths: {
    title: 'Strengths',
    icon: (
      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    bulletColor: 'text-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-l-green-500',
  },
  improvements: {
    title: 'Areas for Improvement',
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    bulletColor: 'text-amber-500',
    bgColor: 'bg-amber-50',
    borderColor: 'border-l-amber-500',
  },
};

export default function FeedbackCard({ type, items }: FeedbackCardProps) {
  const { title, icon, bulletColor, borderColor } = config[type];

  return (
    <Card className={`border-l-4 ${borderColor}`}>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${bulletColor} bg-current`} />
            <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
