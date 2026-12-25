// Not links yet: add the real page URLs here once the accounts exist.
const icons = [
  {
    name: "Facebook",
    path: "M14 22v-9h3l.5-3.5H14V7.3c0-1 .4-1.8 1.9-1.8h1.8V2.3C17.3 2.2 16.3 2 15.2 2 12.5 2 10.5 3.7 10.5 6.8v2.7H7.5V13h3v9z",
  },
  {
    name: "YouTube",
    path: "M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z",
  },
  {
    name: "Instagram",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
  },
];

export function SocialIcons() {
  return (
    <ul className="flex gap-2.5">
      {icons.map(({ name, path }) => (
        <li
          key={name}
          title={`${name} (coming soon)`}
          className="grid size-9 place-items-center rounded-full bg-[#f5f9ee] text-brand"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4.5">
            <path d={path} fill="currentColor" fillRule="evenodd" />
          </svg>
          <span className="sr-only">{name} (coming soon)</span>
        </li>
      ))}
    </ul>
  );
}
