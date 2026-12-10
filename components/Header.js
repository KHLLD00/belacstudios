"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "/rates/", label: "Rates" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#studio", label: "Studio" },
  { href: "/terms/", label: "Terms" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // While the menu is open: stop the page scrolling, close on Escape or on a desktop-width screen.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = (e) => e.matches && close();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur">
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label="Belac Studios home" onClick={() => setOpen(false)}>
            <img src="/img/belac-logo.png" alt="Belac Studios" width="48" height="48" className="h-12 w-12" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="link-draw py-2 text-[0.95rem]">
                {l.label}
              </Link>
            ))}
            <Link href="/book/" className="btn btn-book">
              Book a session
            </Link>
          </nav>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-6 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-8 pt-6 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-5 font-serif text-4xl"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/book/" onClick={() => setOpen(false)} className="btn btn-book mt-auto w-full">
            Book a session
          </Link>
        </nav>
      )}
    </>
  );
}
