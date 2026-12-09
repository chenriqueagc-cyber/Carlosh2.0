import type { CSSProperties } from 'react';
import type { Segment, TerminalCommand } from '../../data/site';

type Props = {
  title: string;
  status: string;
  commands: TerminalCommand[];
  training: string;
  statusBoxes: { label: string; value: string }[];
};

function Line({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.tone ? (
          <span key={index} className={`terminal-accent-${segment.tone}`}>
            {segment.text}
          </span>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}

export function TerminalCard({ title, status, commands, training, statusBoxes }: Props) {
  return (
    <div className="neural-card">
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="terminal-title">{title}</div>
        <div className="terminal-status">{status}</div>
      </div>

      <div className="terminal-body">
        {commands.map((command, index) => (
          <div className="terminal-block" key={command.cmd} style={{ '--row': index } as CSSProperties}>
            <div className="terminal-row">
              <span className="terminal-prompt" aria-hidden="true">
                $
              </span>
              <span className="terminal-cmd" data-testid="terminal-command">
                {command.cmd}
              </span>
            </div>
            <div className="terminal-output">
              {command.output.map((line, lineIndex) => (
                <span className="terminal-line" key={lineIndex}>
                  <Line segments={line} />
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="terminal-training">{training}</div>
      </div>

      <div className="status-grid">
        {statusBoxes.map((box) => (
          <div className="status-box" key={box.label}>
            <div className="status-label">{box.label}</div>
            <div className="status-val">
              {box.label === 'Modo Operacional' && (
                <span className="status-dot" aria-hidden="true">
                  •
                </span>
              )}{' '}
              {box.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
