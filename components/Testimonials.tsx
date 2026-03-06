"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollAnimator from "./ScrollAnimator";

const testimonials = [
  {
    quote:
      "\"I came in thinking I just needed to manage my anxiety better. What I found was a space to finally understand where it was coming from — and that changed everything.\"",
    initials: "A.M.",
    detail: "Client for 14 months",
  },
  {
    quote:
      "\"Dr. Reynolds doesn't do the 'how does that make you feel' routine. She's direct, insightful, and genuinely warm. For the first time, therapy felt like real work — the kind that actually moves the needle.\"",
    initials: "J.K.",
    detail: "Client for 8 months",
  },
  {
    quote:
      "\"I'd tried therapy twice before and it never stuck. This was different. There's something about her approach — honest without being harsh, structured without being rigid. I'm not the same person I was a year ago.\"",
    initials: "R.S.",
    detail: "Client for 18 months",
  },
];

const AUTOPLAY_MS = 6000;

const slideVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [hovering, setHovering] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  // Autoplay
  useEffect(() => {
    if (hovering) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [hovering, next]);

  // Touch swipe support
  const [touchStart, setTouchStart] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.changedTouches[0].screenX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrent((prev) => (prev + 1) % testimonials.length);
      } else {
        setCurrent(
          (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
      }
    }
  };

  return (
    <section
      id="testimonialsSection"
      className="py-20 md:py-28 bg-section-sage"
      aria-label="Client testimonials"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ScrollAnimator className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            What Clients Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-[1.7]">
            Real experiences from people who&apos;ve done this work.
            <span className="block text-xs mt-1 opacity-60">
              Names abbreviated for privacy.
            </span>
          </p>
        </ScrollAnimator>

        <ScrollAnimator className="max-w-2xl mx-auto">
          <div
            className="relative min-h-[240px]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <p className="font-heading italic text-lg md:text-xl leading-[1.7] text-foreground text-center">
                  {testimonials[current].quote}
                </p>
                <footer className="mt-6 flex flex-col items-center gap-2 text-center">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-heading font-semibold text-sm"
                    aria-hidden="true"
                  >
                    {testimonials[current].initials}
                  </span>
                  <cite className="text-sm text-muted-foreground not-italic">
                    {testimonials[current].detail}
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <nav
            className="flex items-center justify-center gap-3 mt-8"
            aria-label="Testimonial navigation"
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                className={`rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  i === current
                    ? "w-6 h-2 bg-primary rounded"
                    : "w-2 h-2 bg-border hover:bg-muted-foreground/40 hover:scale-130"
                }`}
              />
            ))}
          </nav>
        </ScrollAnimator>
      </div>
    </section>
  );
}
