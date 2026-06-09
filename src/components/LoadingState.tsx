import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export default function LoadingState({
  message = "Processing...",
  className,
}: LoadingStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center p-12 text-center", className)}>
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-full border-4 border-primary/10" />
        <Loader2 className="absolute top-0 left-0 w-16 h-16 text-primary animate-spin" />
      </div>
      <p className="text-lg font-medium text-foreground animate-pulse">
        {message}
      </p>
      <p className="text-sm text-muted-foreground mt-2 max-w-xs">
        This might take a few moments depending on the file size.
      </p>
    </div>
  );
}
