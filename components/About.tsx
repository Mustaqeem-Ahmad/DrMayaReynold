"use client";

import Image from "next/image";
import ScrollAnimator from "./ScrollAnimator";



export default function About() {
  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-section-sage"
      aria-label="About Dr. Reynolds"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 items-center md:grid-cols-2 md:gap-16">
          {/* Text — on mobile appears second, on desktop appears first */}
          <ScrollAnimator variant="fade-right" className="order-2 md:order-1">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              About <span className="italic text-[35px]">Dr. Maya Reynolds, PsyD</span>
            </h2>
            <div className="text-muted-foreground leading-[1.7] space-y-4 mb-6">
             <p>
             I&apos;m a licensed clinical psychologist based in Santa Monica,
             California. I work with adults who feel overwhelmed by anxiety,
             stress, trauma, or burnout — people who often appear
             high-functioning on the outside but internally feel stuck,
             exhausted, or caught in constant overthinking.
             </p>

            <p>
            My approach to therapy is warm, collaborative, and grounded.
            I integrate evidence-based methods such as cognitive-behavioral
            therapy (CBT), mindfulness-based practices, EMDR, and
            body-oriented techniques to help clients understand both the
            emotional and physiological patterns behind what they&apos;re
            experiencing.
            </p>

            <p>
            I believe therapy works best when it&apos;s supportive,
            honest, and focused on meaningful change. My goal is not
            only to reduce symptoms, but to help clients build insight,
            resilience, and a healthier relationship with themselves
            over time.
            </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => smoothScroll(e, "#contact")}
              className="inline-flex items-center justify-center rounded-full border border-border bg-background text-foreground text-sm font-medium px-6 h-10 hover:bg-accent/[0.08] hover:border-accent/30 transition-all duration-200"
            >
              Get in Touch
            </a>
          </ScrollAnimator>

          {/* Portrait — on mobile appears first, on desktop appears second */}
          <ScrollAnimator variant="fade-left" className="order-1 md:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted shadow-[0_25px_50px_-12px_rgb(0_0_0/0.08)]">
              <Image
                src="/Dr. Maya Reynolds.png"
                alt="Dr. Maya Reynolds, PsyD — Licensed Clinical Psychologist in Santa Monica, CA"
                width={600}
                height={750}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
