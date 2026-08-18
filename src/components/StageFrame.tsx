import { type ReactNode } from "react";

type StageFrameProps = {
  children: ReactNode;
  className?: string;
};

export function StageFrame({ children, className = "" }: StageFrameProps) {
  return (
    <div
      className={`flex h-[36svh] w-full shrink-0 items-center justify-center px-4 py-2 md:h-full md:px-6 md:py-8 ${className}`}
    >
      <div className="stage-frame">{children}</div>
    </div>
  );
}
