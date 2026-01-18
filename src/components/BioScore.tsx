interface BioScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function BioScore({ score, size = 'md' }: BioScoreProps) {
  const sizes = {
    sm: { width: 60, fontSize: 'text-sm', strokeWidth: 4 },
    md: { width: 80, fontSize: 'text-lg', strokeWidth: 5 },
    lg: { width: 100, fontSize: 'text-xl', strokeWidth: 6 },
  };

  const config = sizes[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = (score / 10) * 100;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={config.width}
        height={config.width}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={config.width / 2}
          cy={config.width / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={config.strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx={config.width / 2}
          cy={config.width / 2}
          r={radius}
          stroke={score >= 8.5 ? '#39FF14' : score >= 7 ? '#FF6B35' : '#FFD700'}
          strokeWidth={config.strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-bold text-[#0A2463] ${config.fontSize}`}>
          {score.toFixed(1)}
        </span>
        <span className="text-xs text-gray-500">/10</span>
      </div>
    </div>
  );
}
