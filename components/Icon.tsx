export function Icon({ name, className }: { name: "download" | "mail" | "github" | "linkedin" | "facebook" | "music"; className?: string }) {
  const paths = {
    download: "M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4",
    mail: "M3 5h18v14H3z M3 6l9 7 9-7",
    github: "M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-2-1-2.5 4-.5 6-2 6-6 0-1.5-.5-2.5-1.5-3.5.4-1 .4-2.3 0-3.5-1.5 0-3 .7-4 1.5a15 15 0 0 0-5 0C8.5 3.2 7 2.5 5.5 2.5c-.4 1.2-.4 2.5 0 3.5C4.5 7 4 8 4 9.5c0 4 2 5.5 6 6-.7.5-1 1.5-1 2.5",
    linkedin: "M3 9h4v12H3z M3 3h4v3H3z M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7z",
    facebook: "M14 22V13h3l1-4h-4V6c0-1 1-1 4-1V2h-3c-4 0-5 2-5 5v2H7v4h3v9",
    music: "M4 10v4m4-7v10m4-13v16m4-13v10m4-7v4",
  };
  return <svg className={className} aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
