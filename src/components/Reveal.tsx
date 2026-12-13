import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Lightweight section wrapper using CSS content-visibility to skip off-screen
 * layout and paint work during initial load without forced reflows.
 */
export function Reveal({ children, className = '' }: RevealProps) {
  return (
    <div
      className={className}
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 650px' }}
    >
      {children}
    </div>
  );
}
