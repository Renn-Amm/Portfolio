/* =============================================================
   WINDOW: retro "app window" frame used around cards, the
   avatar and the project modal.
   <Window title="about_me.exe" status="Ready">…</Window>
   ============================================================= */
import type { ReactNode } from "react";
import "./Window.css";

interface Props {
  title: string;
  /** small text in the bottom status bar (optional) */
  status?: ReactNode;
  /** custom buttons on the right of the title bar; defaults to decorative _ □ × */
  controls?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Window({ title, status, controls, className = "", children }: Props) {
  return (
    <div className={`window ${className}`}>
      <div className="window__bar">
        <span className="window__title mono">
          <span className="window__icon" aria-hidden="true" />
          {title}
        </span>
        <span className="window__controls">
          {controls ?? (
            <span className="window__deco mono" aria-hidden="true">_ □ ×</span>
          )}
        </span>
      </div>
      <div className="window__body">{children}</div>
      {status && (
        <div className="window__status mono">
          <span className="window__dot" aria-hidden="true" />
          {status}
        </div>
      )}
    </div>
  );
}
