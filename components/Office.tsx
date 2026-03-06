"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollAnimator from "./ScrollAnimator";

const officeImages = [
  {
    src: "/office1.jpeg",
    alt: "Therapy room at Dr. Maya Reynolds' Santa Monica office",
  },
  {
    src: "/office2.jpeg",
    alt: "Welcoming waiting area with natural light and soft textures",
  },
  {
    src: "/office3.png",
    alt: "A quiet corner of the office — warm afternoon light and thoughtful details",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Office() {
  return (
    <section
      id="office"
      className="py-20 md:py-28 bg-background"
      aria-label="Office space"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ScrollAnimator className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            A Calm Space, Built for This Work
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-[1.7]">
            Located in 123th Street 45 W, Santa Monica, CA 90401
            — my office is designed to feel
            unhurried, private, and genuinely comfortable. Because where you do
            this work matters.
          </p>
        </ScrollAnimator>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {officeImages.map((img) => (
            <motion.div
              key={img.alt}
              variants={cardVariants}
              className="group rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted shadow-[0_10px_30px_-8px_rgb(0_0_0/0.08)]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <ScrollAnimator className="mt-10">
          <p className="text-center text-sm text-muted-foreground">
            In-person sessions available Monday through Thursday · 123th Street 45 W, Santa Monica, CA 90401
          </p>
        </ScrollAnimator>
      </div>
    </section>
  );
}
