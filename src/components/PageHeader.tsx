import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
}

export default function PageHeader({
  title,
  subtitle,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("text-center max-w-2xl mx-auto mb-12", className)}>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
        {title}
      </h1>
      <p className="text-lg text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}
