import type { ReactNode } from "react";

const drawings = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  filter: <path d="M3 5h18l-7 8v5l-4 2v-7z" />,
  pin: (
    <>
      <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  book: <path d="M12 5v15M3 4c4-1 7 0 9 1 2-1 5-2 9-1v14c-4-1-7 0-9 2-2-2-5-3-9-2z" />,
  leaf: (
    <>
      <path d="M5 17C2 7 12 4 21 3c0 11-6 17-15 14M3 21l11-11" />
    </>
  ),
  health: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  rights: (
    <>
      <path d="M12 3v17M7 20h10M3 7h18M5 7l-3 8h6L5 7Zm14 0-3 8h6l-3-8Z" />
      <circle cx="12" cy="5" r="2" />
    </>
  ),
  community: (
    <>
      <circle cx="12" cy="6" r="2.5" />
      <path d="M8 13v-1a4 4 0 0 1 8 0v1M8 21v-3l-4-5V8m12 13v-3l4-5V8M5 12l4 3m10-3-4 3" />
    </>
  ),
  animal: (
    <>
      <path d="M7 15q5-8 10 0c4 5 0 7-5 5-5 2-9 0-5-5Z" />
      <ellipse cx="4.5" cy="9" rx="1.7" ry="2.3" />
      <ellipse cx="9" cy="5.5" rx="1.7" ry="2.3" />
      <ellipse cx="15" cy="5.5" rx="1.7" ry="2.3" />
      <ellipse cx="19.5" cy="9" rx="1.7" ry="2.3" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export function ExploreIcon({ name }: { name: keyof typeof drawings }) {
  return (
    <svg
      className="explore-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  );
}
