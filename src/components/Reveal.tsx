import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Lightweight section wrapper without forced reflows.
 */
export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}
