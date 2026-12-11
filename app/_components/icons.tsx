/**
 * Shared inline SVG sprite. Rendered once per page; <Icon> references a symbol by name.
 * Symbol IDs are prefixed to avoid collisions with other SVG definitions on the page.
 */
export type IconName =
  | "arrow"
  | "pulse"
  | "logs"
  | "config"
  | "check"
  | "inspect"
  | "shield"
  | "git"
  | "menu"
  | "close"
  | "pause"
  | "play"
  | "code"
  | "kafka"
  | "chat"
  | "key"
  | "container"
  | "spark";

export function IconSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <symbol id="sv-arrow" viewBox="0 0 24 24">
          <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </symbol>
        <symbol id="sv-pulse" viewBox="0 0 24 24">
          <path d="M2 12h5l3-8 4 16 3-8h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-logs" viewBox="0 0 24 24">
          <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </symbol>
        <symbol id="sv-config" viewBox="0 0 24 24">
          <path d="M8 5 3 12l5 7m8-14 5 7-5 7m-3-15-2 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-check" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="m8 12 3 3 5-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </symbol>
        <symbol id="sv-inspect" viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="m15 15 5 5M7 10h6m-3-3v6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
        </symbol>
        <symbol id="sv-shield" viewBox="0 0 24 24">
          <path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6zM8 12l3 3 5-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </symbol>
        <symbol id="sv-git" viewBox="0 0 24 24">
          <circle cx="6" cy="5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6" cy="19" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="18" cy="5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 7.5v9M18 7.5c0 6-4 6-9.5 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-pause" viewBox="0 0 24 24">
          <path d="M9 5v14M15 5v14" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
        </symbol>
        <symbol id="sv-play" viewBox="0 0 24 24">
          <path d="m8 5 11 7-11 7z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
        </symbol>
        {/* The prototype drew these two without stroke attributes, so they rendered as solid black shapes. */}
        <symbol id="sv-code" viewBox="0 0 24 24">
          <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </symbol>
        <symbol id="sv-kafka" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5">
            <circle cx="7" cy="5" r="2.5" />
            <circle cx="7" cy="12" r="2.5" />
            <circle cx="7" cy="19" r="2.5" />
            <circle cx="18" cy="9" r="2.5" />
            <circle cx="18" cy="16" r="2.5" />
            <path d="m9 6 6 2M9 12l6-2m-6 3 6 2m-6 3 6-2" />
          </g>
        </symbol>
        <symbol id="sv-chat" viewBox="0 0 24 24">
          <path d="M4 5h16v11H10l-4 4v-4H4zM8 9h8m-8 3h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </symbol>
        <symbol id="sv-key" viewBox="0 0 24 24">
          <circle cx="7.5" cy="16.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="m10.8 13.2 9.2-9.2m-4 4 2.5 2.5m-5-.2 2 2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </symbol>
        <symbol id="sv-container" viewBox="0 0 24 24">
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
        </symbol>
        <symbol id="sv-spark" viewBox="0 0 24 24">
          <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7zM18.5 15.5c.3 1.9 1 2.6 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.4 2.7-1.1 3-3z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className}>
      <use href={`#sv-${name}`} />
    </svg>
  );
}
