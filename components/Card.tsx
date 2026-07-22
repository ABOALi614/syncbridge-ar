import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-ink/[0.06] bg-white p-6 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}
