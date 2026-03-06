"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <footer className="py-10 border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading font-semibold text-foreground">
              Dr. Maya Reynolds, PsyD
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Licensed Clinical Psychologist · 123th Street 45 W, Santa Monica, CA 90401
            </p>
          </div>
          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            {[
              { label: "About", href: "#about" },
              { label: "Services", href: "#services" },
              { label: "FAQ", href: "#faq" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => smoothScroll(e, item.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground/60">
            &copy; {currentYear} Dr. Maya Reynolds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
