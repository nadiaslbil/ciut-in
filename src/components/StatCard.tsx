import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  className?: string;
}

export default function StatCard({
  label,
  value,
  icon,
  className,
}: StatCardProps) {
  return (
    <div className={cn("bg-white p-6 rounded-2xl border border-border shadow-sm", className)}>
      <div className="flex items-center gap-4">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
      </div>
    </div>
  );
}
