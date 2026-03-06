"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollAnimator from "./ScrollAnimator";

const faqs = [
  {
    question: "What does a first session look like?",
    answer:
      "The first session is a chance for us to get to know each other. I'll ask about what's bringing you in, your history, and what you're hoping to get from therapy. It's also your opportunity to ask questions and see if the fit feels right. There's no pressure — just an honest conversation.",
  },
  {
    question: "What kind of therapy do you practice?",
    answer:
      "My approach is integrative, drawing primarily from psychodynamic therapy, cognitive-behavioral therapy (CBT), and mindfulness-based techniques. I tailor my methods to what works best for each individual rather than applying a one-size-fits-all approach.",
  },
  {
    question: "How often do we meet?",
    answer:
      "Most clients start with weekly sessions to build momentum and establish a strong therapeutic relationship. As things progress, we may adjust the frequency based on your needs and goals.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "I'm an out-of-network provider, which means I don't bill insurance directly. However, I can provide a superbill that you can submit to your insurance company for potential reimbursement. Many PPO plans offer partial coverage for out-of-network providers.",
  },
  {
    question: "Do you offer virtual sessions?",
    answer:
      "Currently, I offer in-person sessions only at my Santa Monica office. I find that being physically present in the same space creates a depth of connection that's harder to replicate over video.",
  },
  {
    question: "How long does therapy last?",
    answer:
      "There's no set timeline — it depends on your goals, the complexity of what you're working through, and the pace that feels right. Some people find what they need in a few months; others benefit from longer-term work. We'll check in regularly about how things are going.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-section-warm"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 items-start md:grid-cols-2 md:gap-16">
          <ScrollAnimator variant="fade-up">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Questions You Might Have
            </h2>
            <p className="text-muted-foreground leading-[1.7]">
              Starting therapy is a big step. Here are some things people
              commonly want to know before reaching out.
            </p>
          </ScrollAnimator>

          <ScrollAnimator variant="fade-up" delay={0.15}>
            <div className="flex flex-col">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b border-border/60"
                >
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={openIndex === i}
                    className="flex items-center justify-between w-full py-4 text-left text-base font-medium text-foreground hover:text-accent transition-colors duration-200 gap-4"
                  >
                    <span className="leading-[1.4]">{faq.question}</span>
                    <svg
                      className={`w-4 h-4 flex-shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: 0.25 },
                        }}
                        className="overflow-hidden"
                        role="region"
                      >
                        <p className="pb-4 text-sm text-muted-foreground leading-[1.7]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
