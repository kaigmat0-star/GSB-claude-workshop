import Card from '@/components/ui/Card';
import { StarEvaluation } from '@/lib/types';

interface StarBreakdownProps {
  evaluation: StarEvaluation;
}

const labels: { key: keyof StarEvaluation; label: string; description: string }[] = [
  { key: 'situation', label: 'Situation', description: 'Setting the context' },
  { key: 'task', label: 'Task', description: 'Your responsibility' },
  { key: 'action', label: 'Action', description: 'Steps you took' },
  { key: 'result', label: 'Result', description: 'Outcomes achieved' },
];

export default function StarBreakdown({ evaluation }: StarBreakdownProps) {
  return (
    <Card>
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
        STAR Framework Evaluation
      </h3>
      <div className="space-y-4">
        {labels.map(({ key, label, description }) => {
          const item = evaluation[key];
          return (
            <div key={key} className="flex items-start gap-3">
              <div className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center ${
                item.present ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {item.present ? (
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-medium text-gray-900 text-sm">{label}</span>
                  <span className="text-xs text-gray-400">{description}</span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{item.feedback}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
