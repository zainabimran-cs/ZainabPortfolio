import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black px-5 py-6 text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row lg:px-16">
        <p className="text-center text-xs sm:text-sm">
          © 2026 Zainab Imran. Built with React.
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
