"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "../config/navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="absolute top-1/2 right-0 flex size-11 -translate-y-1/2 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={`h-0.5 w-6 bg-white transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`}
        />
        <span className={`h-0.5 w-6 bg-white ${isOpen ? "opacity-0" : ""}`} />
        <span
          className={`h-0.5 w-6 bg-white transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {isOpen && (
        <nav className="absolute inset-x-0 top-full z-10 mt-4 flex flex-col items-center gap-6 border-y border-muted bg-surface py-8 text-xl font-bold uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#register"
            onClick={closeMenu}
            className="bg-accent px-[41px] py-3 [clip-path:polygon(25px_0,calc(100%-25px)_0,100%_50%,calc(100%-25px)_100%,25px_100%,0_50%)]"
          >
            Play the Beta
          </Link>
        </nav>
      )}
    </div>
  );
}
