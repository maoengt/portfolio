declare module "framer-motion" {
  import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentType, HTMLAttributes, ReactNode } from "react";

  type MotionProps = HTMLAttributes<HTMLElement> & AnchorHTMLAttributes<HTMLAnchorElement> & ButtonHTMLAttributes<HTMLButtonElement> & {
    initial?: unknown;
    animate?: unknown;
    exit?: unknown;
    transition?: unknown;
    whileInView?: unknown;
    viewport?: unknown;
  };

  export const motion: Record<string, ComponentType<MotionProps>>;
  export function useReducedMotion(): boolean | null;
  export function AnimatePresence(props: {
    children?: ReactNode;
    mode?: "sync" | "wait" | "popLayout";
    initial?: boolean;
  }): React.JSX.Element;
}
