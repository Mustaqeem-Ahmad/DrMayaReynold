"use client";

import Image from "next/image";
import ScrollAnimator from "./ScrollAnimator";
import { motion } from "framer-motion";

const services = [
  {
    title: "Anxiety Treatment",
    description:
      "Persistent worry, restlessness, and the sense that you can't fully relax — we work together to understand the roots of your anxiety and develop practical strategies that fit your life.",
    image:
      "/services1.png",
    alt: "Grounding and calm — anxiety treatment in Santa Monica",
  },
  {
    title: "Depression & Low Mood",
    description:
      "When motivation fades and the things you used to enjoy feel flat, therapy provides a structured space to reconnect with what matters and build momentum toward feeling like yourself again.",
    image:
      "/services2.png",
  },
  {
    title: "Relationship Concerns",
    description:
      "Patterns in how we connect with others often reflect deeper dynamics. Whether it's romantic relationships, family, or friendships — we examine what's not working and why.",
    image:
      "/services3.png",
    alt: "Connection and understanding — relationship therapy",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-background"
      aria-label="Therapy services"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ScrollAnimator className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            How I Can Help
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-[1.7]">
            Individual therapy for adults in Santa Monica, grounded in
            evidence-based approaches and tailored to your specific concerns.
          </p>
        </ScrollAnimator>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 md:grid-cols-3"
        >
          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={cardVariants}
              className="group rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-muted shadow-[0_10px_30px_-8px_rgb(0_0_0/0.08)]">
                <Image
                  src={service.image}
                  alt="service.alt"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-[1.7] text-sm">
                {service.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
