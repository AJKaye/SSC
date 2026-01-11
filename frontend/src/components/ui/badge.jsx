import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: 
          "text-foreground border-border",
        success:
          "border-transparent bg-success/10 text-success border-success/20",
        warning:
          "border-transparent bg-warning/10 text-warning border-warning/20",
        info:
          "border-transparent bg-info/10 text-info border-info/20",
        supervised:
          "border-transparent bg-ai-supervised/10 text-ai-supervised border-ai-supervised/20",
        unsupervised:
          "border-transparent bg-ai-unsupervised/10 text-ai-unsupervised border-ai-unsupervised/20",
        generative:
          "border-transparent bg-ai-generative/10 text-ai-generative border-ai-generative/20",
        data:
          "border-transparent bg-ai-data/10 text-ai-data border-ai-data/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge, badgeVariants }
