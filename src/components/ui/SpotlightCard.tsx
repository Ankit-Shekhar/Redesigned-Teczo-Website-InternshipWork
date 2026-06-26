import React, { useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const position = useMousePosition(cardRef);

  return (
    <div
      ref={cardRef}
      style={{
        '--mouse-x': `${position.x}px`,
        '--mouse-y': `${position.y}px`,
      } as React.CSSProperties}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}
