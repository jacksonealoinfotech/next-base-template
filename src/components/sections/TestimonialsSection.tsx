'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '@/content/testimonials';
import { fadeIn } from '@/lib/animations';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex] ?? testimonials[0];

  if (!activeTestimonial) {
    return null;
  }

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section id="testimonials" ariaLabelledBy="testimonials-heading" spacing="lg">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal variant="fadeUp">
              <Eyebrow className="mb-3">Client Perspectives</Eyebrow>
              <Heading as="h2" id="testimonials-heading">
                Trusted by teams who value clarity and velocity.
              </Heading>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Hear directly from product and engineering leaders we have partnered with.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-2 font-mono text-xs text-muted">
                  0{activeIndex + 1} / 0{testimonials.length}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface p-7 shadow-card sm:p-10">
              <Quote className="h-7 w-7 text-primary/40" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.id}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="mt-5"
                >
                  <p className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
                    “{activeTestimonial.quote}”
                  </p>

                  <footer className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {activeTestimonial.author}
                      </p>
                      <p className="text-xs text-muted">
                        {activeTestimonial.role}, {activeTestimonial.company}
                      </p>
                    </div>

                    <div
                      className="flex gap-1.5"
                      role="tablist"
                      aria-label="Select testimonial"
                    >
                      {testimonials.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIndex}
                          aria-label={`Show testimonial from ${item.author}`}
                          onClick={() => setActiveIndex(idx)}
                          className={cn(
                            'h-2 cursor-pointer rounded-full transition-all',
                            idx === activeIndex
                              ? 'w-6 bg-primary'
                              : 'w-2 bg-border-strong hover:bg-muted',
                          )}
                        />
                      ))}
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
