import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  label?: string;
  className?: string;
}

export default function ProgressBar({
  progress,
  label,
  className,
}: ProgressBarProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-center mb-2">
        {label && <span className="text-sm font-medium text-muted-foreground">{label}</span>}
        <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
      </div>
      <div className="h-2 w-full bg-border rounded-full overflow-hidden">
        <div
          className="h-full gradient-purple transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
