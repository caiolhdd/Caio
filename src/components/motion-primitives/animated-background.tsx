// Motion Primitives (MIT): https://github.com/ibelick/motion-primitives, controlado por quem usa (`value`).
import { cn } from "cn";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { Children, cloneElement, useId, type ReactElement, type ReactNode } from "react";

type Filho = ReactElement<{ "data-id": string; className?: string; children?: ReactNode }>;

export type AnimatedBackgroundProps = {
  children: Filho[] | Filho;
  value: string;
  className?: string;
  transition?: Transition;
};

export function AnimatedBackground({ children, value, className, transition }: AnimatedBackgroundProps) {
  const uniqueId = useId();
  return Children.map(children, (child) =>
    cloneElement(
      child,
      { className: cn("relative inline-flex", child.props.className) },
      <>
        <AnimatePresence initial={false}>
          {value === child.props["data-id"] && (
            <motion.span layoutId={`background-${uniqueId}`} className={cn("absolute inset-0", className)} transition={transition} initial={{ opacity: 1 }} exit={{ opacity: 0 }} />
          )}
        </AnimatePresence>
        <span className="relative z-10">{child.props.children}</span>
      </>,
    ),
  );
}
