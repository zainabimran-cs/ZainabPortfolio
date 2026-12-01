import { useState } from "react";

const links = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Journey", id: "journey" },
  { label: "Projects", id: "project" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setOpen(false);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-16 lg:py-7">
        <button
          onClick={() => scrollToSection("home")}
          className="text-left leading-none"
        >
          <span className="block text-2xl font-bold tracking-tight">
            zainab.dev
          </span>
          <span className="block bg-linear-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-lg font-medium text-transparent">
            portfolio
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 text-base font-medium md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollToSection(link.id)}
                className="transition hover:text-fuchsia-400"
              >
                {link.label}
              </button>
            </li>
          ))}

          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-lg bg-linear-to-r from-fuchsia-500 to-violet-500 p-0.5"
            >
              <span className="block rounded-md bg-[#0a0a0a] px-4 py-1.5 font-semibold">
                Contact
              </span>
            </button>
          </li>
        </ul>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 hover:bg-white/10 md:hidden"
          aria-label="Menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="mx-6 flex flex-col rounded-xl border border-white/10 bg-black/95 px-5 py-2 text-sm md:hidden">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollToSection(link.id)}
                className="block w-full py-3 text-left"
              >
                {link.label}
              </button>
            </li>
          ))}

          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full py-3 text-left font-medium text-fuchsia-400"
            >
              Contact
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
