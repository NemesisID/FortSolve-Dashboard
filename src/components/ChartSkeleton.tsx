import { Card } from './ui/card';

export function ChartSkeleton() {
  return (
    <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
      <div className="space-y-4">
        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-6 w-40 bg-[rgb(var(--color-border))] rounded animate-shimmer" />
          <div className="h-4 w-60 bg-[rgb(var(--color-border))] rounded animate-shimmer" />
        </div>
        
        {/* Chart skeleton */}
        <div className="h-[300px] bg-[rgb(var(--color-bg))] rounded-lg flex items-end justify-around gap-2 p-4">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="w-full bg-[rgb(var(--color-border))] rounded-t animate-shimmer"
              style={{
                height: `${Math.random() * 80 + 20}%`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

export function PieChartSkeleton() {
  return (
    <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
      <div className="space-y-4">
        {/* Title skeleton */}
        <div className="h-6 w-40 bg-[rgb(var(--color-border))] rounded animate-shimmer" />
        
        {/* Pie chart skeleton */}
        <div className="flex items-center gap-4">
          <div className="w-[260px] h-[260px] rounded-full bg-[rgb(var(--color-border))] animate-shimmer" />
          <div className="flex-1 space-y-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[rgb(var(--color-border))] animate-shimmer" />
                <div className="h-4 flex-1 bg-[rgb(var(--color-border))] rounded animate-shimmer" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
