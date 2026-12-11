import { useState } from "react";
import { Menu, X, Sun, Moon, Code2 } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"]
];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-xl">
      <nav className="site-container flex h-[76px] items-center justify-between">
        <a href="#home" onClick={close} className="flex items-center gap-3 font-display text-lg font-bold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/20">
            <Code2 size={22} />
          </span>
          <span>Kanimozhi <span className="text-accent">Balaji</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} className="nav-link" href={href}>{label}</a>
          ))}
          <button className="theme-button" onClick={toggleTheme} aria-label="Toggle colour theme">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button className="theme-button" onClick={toggleTheme} aria-label="Toggle colour theme">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--surface)] px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={close} className="nav-link py-1">{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}