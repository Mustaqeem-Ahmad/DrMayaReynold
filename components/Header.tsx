"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navItems = [
  { label: "About", href: "#about", section: "about" },
  { label: "Services", href: "#services", section: "services" },
  { label: "Our Office", href: "#office", section: "office" },
  { label: "FAQ", href: "#faq", section: "faq" },
];

const sectionIds = ["about", "services", "office", "faq"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll handler: frosted glass + active section
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrolled(y > 20);

          // Determine active section
          let current = "";
          for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 140) current = id;
            }
          }
          setActiveSection(current);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (!mobileOpen) return;
    let prev = window.scrollY;

    const handler = () => {
      if (Math.abs(window.scrollY - prev) > 50) {
        setMobileOpen(false);
      }
      prev = window.scrollY;
    };

    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [mobileOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const smoothScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);

      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: "smooth" });
        history.pushState(null, "", href);
      }
    },
    []
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        scrolled
          ? "bg-background/92 backdrop-blur-xl shadow-[0_1px_3px_0_rgb(0_0_0/0.05)]"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav
        className="mx-auto max-w-[93rem] px-6 md:px-8 flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => smoothScroll(e, "#")}
          className="font-heading text-xl font-semibold text-foreground hover:opacity-80 transition-opacity"
        >
          Dr. Maya Reynolds
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.section}
              href={item.href}
              onClick={(e) => smoothScroll(e, item.href)}
              className={`relative text-sm font-normal py-1 transition-colors duration-200 group ${
                activeSection === item.section
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-[-2px] left-0 h-[1.5px] bg-primary transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  activeSection === item.section
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => smoothScroll(e, "#contact")}
            className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium px-6 h-9 hover:bg-[hsl(150,16%,36%)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line
              x1="3" y1="6" x2="21" y2="6"
              className="origin-center transition-transform duration-300"
              style={{
                transform: mobileOpen ? "translateY(6px) rotate(45deg)" : "none",
              }}
            />
            <line
              x1="3" y1="12" x2="21" y2="12"
              className="transition-opacity duration-200"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <line
              x1="3" y1="18" x2="21" y2="18"
              className="origin-center transition-transform duration-300"
              style={{
                transform: mobileOpen ? "translateY(-6px) rotate(-45deg)" : "none",
              }}
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-t border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.section}
                  href={item.href}
                  onClick={(e) => smoothScroll(e, item.href)}
                  className={`block py-2 text-sm transition-all duration-200 ${
                    activeSection === item.section
                      ? "text-foreground pl-2"
                      : "text-muted-foreground hover:text-foreground hover:pl-2"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => smoothScroll(e, "#contact")}
                className="block text-center mt-3 rounded-full bg-primary text-primary-foreground text-sm font-medium px-6 py-2.5 hover:bg-[hsl(150,16%,36%)] transition-colors"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
