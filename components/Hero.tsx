"use client";

import Image from "next/image";
import { motion } from "framer-motion";



export default function Hero() {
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
      className="min-h-screen  flex items-center bg-background pt-20 pb-12 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="mx-auto   max-w-[91rem] px-6 md:px-8 w-full">
        <div className="grid gap-12 items-center md:grid-cols-2 md:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="h-[54.7rem] w-[36rem] mt-8 rounded-t-full overflow-hidden bg-muted shadow-[0_25px_50px_-12px_rgb(0_0_0/0.08)]">
              <Image
                src='/Dr. Maya Reynolds.png'
                alt="Dr. Maya Reynolds, Licensed Clinical Psychologist in Santa Monica "
                width={600}
                height={800}
                priority
                className="w-full  h-full object-cover hover:scale-[1.03] transition-transform duration-[6000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>
            {/* Decorations */}  
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-accent/20 -z-10 animate-float"
              aria-hidden="true"
            />
            <div
              className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-primary/10 -z-10 animate-float-delayed"
              aria-hidden="true"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-semibold leading-[1.15] text-foreground mb-6 tracking-[-0.01em]">
              Clinical Psychology for{" "}
              <span className="text-accent italic">Adults Ready</span> to Feel
              Different.
            </h1>
            <p className="text-lg text-muted-foreground leading-[1.7] max-w-lg mb-8">
              Licensed Clinical Psychologist in Santa Monica, CA — offering
              in-person therapy for anxiety, depression, and relationship
              concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                onClick={(e) => smoothScroll(e, "#contact")}
                className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-medium px-8 h-11 hover:bg-[hsl(150,16%,36%)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
              >
                Schedule a Consultation
              </a>
              <a
                href="#services"
                onClick={(e) => smoothScroll(e, "#services")}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background text-foreground text-base font-medium px-8 h-11 hover:bg-accent/[0.08] hover:border-accent/30 transition-all duration-200"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
