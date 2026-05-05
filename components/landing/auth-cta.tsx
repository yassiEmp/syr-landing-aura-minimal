import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  className?: string;
  variant?: "default" | "outline" | "ghost" | "secondary" | "link";
  size?: "sm" | "default" | "lg";
  withArrow?: boolean;
};

export function AuthCTA({
  label = "Start free",
  className,
  variant = "default",
  size = "lg",
  withArrow = true,
}: Props) {
  return (
    <Button asChild variant={variant} size={size} className={cn("rounded-full", className)}>
      <a href="#get-started">
        <span>{label}</span>
        {withArrow && <ArrowRight className="ml-2 h-4 w-4" aria-hidden />}
      </a>
    </Button>
  );
}
