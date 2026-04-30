import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

interface ProgressProps
  extends React.ComponentProps<typeof ProgressPrimitive.Root> {
  value?: number;
  progressIndicator?: string;
  isRight?: boolean;
}

function Progress({
  className,
  value,
  progressIndicator,
  isRight = false,
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      )}
      {...props}
      dir=""
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={`bg-primary h-full w-full flex-1 transition-all ${progressIndicator}`}
        style={{
          transform: isRight
            ? `translateX(${100 - (value || 0)}%)`
            : `translateX(-${100 - (value || 0)}%)`,
        }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
