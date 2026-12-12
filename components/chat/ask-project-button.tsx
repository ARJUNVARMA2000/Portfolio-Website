"use client";

export function AskProjectButton() {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.currentTarget.focus();
        window.dispatchEvent(new Event("open-ask"));
      }}
      className="min-h-11 shrink-0 rounded-full bg-ink px-5 font-display text-sm font-medium text-white transition-colors hover:bg-accent-text"
    >
      Ask about this project
    </button>
  );
}
