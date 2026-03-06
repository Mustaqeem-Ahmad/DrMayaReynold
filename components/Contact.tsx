"use client";

import ScrollAnimator from "./ScrollAnimator";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 bg-primary overflow-hidden"
      aria-label="Contact"
    >
      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, hsl(150 16% 48% / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(150 16% 48% / 0.1) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 md:px-8 relative z-10">
        <ScrollAnimator className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-foreground mb-6">
            Ready to Start?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-[1.7] mb-8">
            The first step is a brief consultation — no pressure, no commitment.
            Just a conversation to see if working together makes sense.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:dr.reynolds@example.com"
              className="inline-flex items-center justify-center rounded-full bg-background text-foreground px-8 h-12 text-base font-medium hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgb(0_0_0/0.15)] transition-all duration-200"
            >
              Schedule a Free Consultation
            </a>
            <a
              href="tel:+13105551234"
              className="inline-flex items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground px-8 h-12 text-base font-medium hover:border-primary-foreground/70 hover:bg-primary-foreground/[0.08] transition-all duration-200"
            >
              (310) 555-1234
            </a>
          </div>
          <p className="text-primary-foreground/50 text-sm mt-5">
            In-person sessions · Monday–Thursday · 9:00 AM – 6:00 PM · Santa Monica, CA
          </p>
        </ScrollAnimator>
      </div>
    </section>
  );
}
