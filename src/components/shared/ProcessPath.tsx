import { cn } from "@/utils/cn";

interface ProcessStep {
  title: string;
  body: string;
}

interface ProcessPathProps {
  steps: ProcessStep[];
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function ProcessPath({
  steps,
  orientation = "horizontal",
  className,
}: ProcessPathProps) {
  return (
    <ol
      className={cn(
        orientation === "horizontal"
          ? "grid gap-8 md:grid-cols-3 md:gap-0"
          : "grid border-t border-line",
        className
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          data-reveal-item
          className={cn(
            orientation === "horizontal"
              ? "relative border-t border-line pt-6 md:border-l md:border-t-0 md:px-8 md:pt-0 first:md:border-l-0 first:md:pl-0 last:md:pr-0"
              : "grid gap-3 border-b border-line py-7 sm:grid-cols-[0.7fr_1.3fr] sm:gap-10"
          )}
        >
          <h3 className="text-2xl font-medium tracking-[-0.035em]">
            {step.title}
          </h3>
          <p className="max-w-md leading-7 text-ink-muted">{step.body}</p>
          <span className="sr-only">Item {index + 1} of {steps.length}</span>
        </li>
      ))}
    </ol>
  );
}
