import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black px-6 py-6 text-zinc-500 sm:py-7">
      <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-3 lg:px-16">
        <p className="text-left text-xs leading-6 sm:text-sm">
          © 2026 Zainab Imran. Built with React.
        </p>

        <button
          onClick={() =>
            document.getElementById("home")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}
