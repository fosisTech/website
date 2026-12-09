"use client";

import { useSyncExternalStore } from "react";

type Choice = "system" | "light" | "dark";

const MEDIA_QUERY = "(prefers-color-scheme: dark)";

const CHOICES: { value: Choice; label: string; icon: React.ReactNode }[] = [
  {
    value: "system",
    label: "System theme",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="1" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    value: "light",
    label: "Light theme",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  { value: "dark", label: "Dark theme", icon: <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" /> },
];

/** No saved choice means the page follows the device. */
function getChoice(): Choice {
  const saved = document.documentElement.dataset.theme;
  return saved === "light" || saved === "dark" ? saved : "system";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const media = window.matchMedia(MEDIA_QUERY);
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

function setChoice(choice: Choice) {
  if (choice === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = choice;
  }
  try {
    if (choice === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", choice);
  } catch {
    // Storage is blocked, so the choice lasts until the next reload.
  }
}

/** Three icon buttons side by side: system, light, dark. */
export function ThemeToggle() {
  const current = useSyncExternalStore(subscribe, getChoice, () => "system" as Choice);

  return (
    <div role="group" aria-label="Colour theme" className="inline-flex border border-fg">
      {CHOICES.map(({ value, label, icon }) => {
        const active = current === value;
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={label}
            onClick={() => setChoice(value)}
            className={`grid size-11 place-items-center transition-colors not-first:border-l not-first:border-fg ${
              active ? "bg-fg text-page" : "text-fg hover:bg-fg/10"
            }`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {icon}
            </svg>
          </button>
        );
      })}
    </div>
  );
}
