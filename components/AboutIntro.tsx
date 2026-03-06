"use client";

import Image from "next/image";
import ScrollAnimator from "./ScrollAnimator";



export default function AboutIntro() {
  return (
    <section
      id="aboutIntroSection"
      className="py-20 md:py-28 bg-section-warm"
      aria-label="Introduction to therapy"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 items-center md:grid-cols-2 md:gap-16">
          <ScrollAnimator variant="fade-up">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold leading-[1.25] text-foreground mb-4">
              Something has felt off{" "}
              <span className="text-accent italic">for a while now.</span>
            </h2>
            <div className="text-muted-foreground leading-[1.7] space-y-4">
              <p>
                You&apos;re managing — work gets done, relationships carry on, the
                days move forward. But underneath, there&apos;s a persistent weight.
                Maybe it&apos;s the worry that won&apos;t quiet down, or the flatness
                that&apos;s replaced what used to feel meaningful.
              </p>
              <p className="font-medium text-foreground">
                You don&apos;t need to be in crisis to deserve support.
              </p>
              <p>
                Therapy can be a place to slow down, look honestly at what&apos;s
                happening, and start making changes that actually hold. Not
                performative breakthroughs — real, steady shifts.
              </p>
            </div>
          </ScrollAnimator>

          <ScrollAnimator variant="fade-left">
            <div className="aspect-[3/2] rounded-2xl overflow-hidden bg-muted shadow-[0_20px_40px_-12px_rgb(0_0_0/0.08)]">
              <Image
                src="/about.png"
                alt="A quiet moment of reflection — the kind of clarity therapy can support"
                width={800}
                height={533}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
