'use client';

import { Instruction } from '@/hooks/useWebSocketConnection';

interface InstructionPanelProps {
  instructions: Instruction[];
}

export default function InstructionPanel({ instructions }: InstructionPanelProps) {
  return (
    <div className="h-full overflow-y-auto p-4 bg-[var(--color-bg-secondary)] border-l border-[var(--color-border-primary)]">
      <h3 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)]">
        User Actions
      </h3>

      {instructions.length === 0 ? (
        <p className="text-sm text-[var(--color-text-tertiary)]">
          Waiting for user actions…
        </p>
      ) : (
        <ul className="space-y-3">
          {instructions.map((inst, index) => {
            const actionType =
              inst.type === 'instruction'
                ? 'CLICK'
                : inst.type.toUpperCase();

            return (
              <li
                key={index}
                className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30"
              >
                {/* ACTION TYPE */}
                <div className="text-xs font-semibold text-purple-400 uppercase">
                  {actionType}
                </div>

                {/* TARGET TEXT */}
                <div className="text-sm text-white mt-1">
                  {inst.target?.text || '—'}
                </div>

                {/* TIME */}
                {inst.timestamp && (
                  <div className="text-[10px] text-gray-400 mt-1">
                    {new Date(inst.timestamp).toLocaleTimeString()}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
