'use client';

import { useEffect, useState } from 'react';
import { Instruction } from '@/hooks/useWebSocketConnection';

interface Props {
  currentTime: number; // kept for future playback mode
  events: Instruction[];
  videoWidth: number;
  videoHeight: number;
  originalViewport: { width: number; height: number };
  effectDuration?: number;
}

export default function EventOverlay({
  events,
  videoWidth,
  videoHeight,
  originalViewport,
  effectDuration = 0.8
}: Props) {
  const [activeEvent, setActiveEvent] = useState<Instruction | null>(null);

  /**
   * LIVE MODE:
   * Show latest event immediately
   */
  useEffect(() => {
    if (!events.length) return;

    const latest = events[events.length - 1];
    setActiveEvent(latest);

    const timeout = setTimeout(() => {
      setActiveEvent(null);
    }, effectDuration * 1000);

    return () => clearTimeout(timeout);
  }, [events, effectDuration]);

  if (!activeEvent?.target?.bbox) return null;

  const type = activeEvent.type.toLowerCase();

  // Scale bbox
  const scaleX = videoWidth / originalViewport.width;
  const scaleY = videoHeight / originalViewport.height;

  const bbox = {
    x: activeEvent.target.bbox.x * scaleX,
    y: activeEvent.target.bbox.y * scaleY,
    width: activeEvent.target.bbox.width * scaleX,
    height: activeEvent.target.bbox.height * scaleY,
  };

  const styles = {
    click: {
      border: 'border-blue-500',
      bg: 'bg-blue-600',
      glow: 'rgba(59,130,246,0.9)',
      ripple: true
    },
    scroll: {
      border: 'border-green-500',
      bg: 'bg-green-600',
      glow: 'rgba(16,185,129,0.9)',
      ripple: false
    },
    input: {
      border: 'border-yellow-500',
      bg: 'bg-yellow-600',
      glow: 'rgba(245,158,11,0.9)',
      ripple: false
    }
  };

  const style = styles[type as keyof typeof styles] || styles.click;

  return (
    <div className="absolute inset-0 pointer-events-none z-50">

      {/* Spotlight */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <mask id="spotlight">
            <rect width="100%" height="100%" fill="white" />
            <rect
              x={bbox.x - 20}
              y={bbox.y - 20}
              width={bbox.width + 40}
              height={bbox.height + 40}
              rx="12"
              fill="black"
            />
          </mask>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.65)"
          mask="url(#spotlight)"
        />
      </svg>

      {/* Highlight Box */}
      <div
        className={`absolute border-4 ${style.border} rounded-lg`}
        style={{
          left: bbox.x,
          top: bbox.y,
          width: bbox.width,
          height: bbox.height,
          boxShadow: `0 0 25px ${style.glow}, 0 0 50px ${style.glow}`,
          animation: 'pulse 1s ease-in-out infinite'
        }}
      >
        {/* Label */}
        <div className={`absolute -top-10 left-0 ${style.bg} text-white px-3 py-1 rounded text-xs font-bold`}>
          {type.toUpperCase()}
          {activeEvent.target.text && (
            <span className="ml-2 opacity-90">
              "{activeEvent.target.text}"
            </span>
          )}
        </div>

        {/* Ripple */}
        {style.ripple && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-10 h-10 ${style.bg} rounded-full animate-ping opacity-60`} />
            <div className={`absolute w-4 h-4 ${style.bg} rounded-full`} />
          </div>
        )}
      </div>

      {/* Arrow */}
      {type === 'click' && (
        <svg
          className="absolute animate-bounce"
          style={{
            left: bbox.x + bbox.width / 2 - 20,
            top: Math.max(10, bbox.y - 60)
          }}
          width="40"
          height="60"
        >
          <path
            d="M20 50 L20 15 L10 25 M20 15 L30 25"
            stroke="#3b82f6"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      )}

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
