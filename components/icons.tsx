const paths = {
  down: <path d="M12 3v17m-7-7 7 7 7-7" />,
  right: <path d="M3 12h17m-7-7 7 7-7 7" />,
  upRight: <path d="M5 19 19 5M6 5h13v13" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.8" /></>,
  menu: <path d="M2 8h20M2 16h20" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  search: <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 8 6a1.6 1.6 0 0 0 2 0l8-6" /></>,
  sparkle: <path fill="currentColor" stroke="none" d="M10 2c1.4 7.4 2.6 8.6 10 10-7.4 1.4-8.6 2.6-10 10C8.6 14.6 7.4 13.4 0 12 7.4 10.6 8.6 9.4 10 2Zm9-2c.7 3.2 1.4 3.9 4.6 4.6C20.4 5.3 19.7 6 19 9.2 18.3 6 17.6 5.3 14.4 4.6 17.6 3.9 18.3 3.2 19 0Z" />,
  linkedin: <path stroke="none" fill="currentColor" d="M3.5 2h17A1.5 1.5 0 0 1 22 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2ZM5 9.5V19h3V9.5H5Zm1.5-4.8a1.74 1.74 0 1 0 0 3.48 1.74 1.74 0 1 0 0-3.48ZM10 9.5V19h3v-4.7c0-1.4.45-2.4 1.83-2.4 1.34 0 1.47 1.2 1.47 2.47V19h3v-5.22c0-2.6-.56-4.52-3.55-4.52-1.46 0-2.45.8-2.85 1.55V9.5H10Z" />,
  github: <path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.04 1.76 2.71 1.25 3.37.95.1-.75.4-1.25.73-1.54-2.55-.28-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.09-.12-.3-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.75.12 3.05.74.81 1.18 1.84 1.18 3.09 0 4.41-2.7 5.39-5.26 5.67.42.36.79 1.06.79 2.14v3.15c0 .3.2.66.8.55A11.5 11.5 0 0 0 12 .7Z" />,
  play: <path d="m7 4 13 8-13 8Z" fill="currentColor" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="3" />,
};

export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function Monogram() {
  return (
    <svg aria-hidden width="54" height="32" viewBox="0 0 54 32">
      <path fill="currentColor" d="M0 29 14 3h6.5l14 26H27L17.25 10.8 7.5 29ZM25 3h7.5l5 10L43 3h7.5l-13 24Z" />
      <circle cx="47.5" cy="25.5" r="3.8" fill="var(--accent)" />
    </svg>
  );
}
