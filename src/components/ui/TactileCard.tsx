import React from "react";

interface TactileCardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function TactileCard({
  children,
  className = "",
  interactive = false,
}: TactileCardProps) {
  return (
    <div
      className={`bg-surface-container-lowest border-[1.5px] border-ink rounded-lg p-4 tactile-shadow ${
        interactive
          ? "transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
