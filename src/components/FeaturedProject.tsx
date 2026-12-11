import { motion } from 'framer-motion';
import { CheckCircle2, Globe2, Languages, LayoutTemplate, Sparkles } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

const FEATURE_ICONS = [Sparkles, LayoutTemplate, CheckCircle2, Languages, Globe2];

export function FeaturedProject() {
  return (
    <section className="relative bg-[#EDE6FA] text-[#19171B] py-24 sm:py-32 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#E89BAE]/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mb-12"
        >
          <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
            04 / FEATURED ACADEMIC PROJECT
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.5rem)] font-extrabold tracking-tight leading-[1.04] max-w-3xl">
              {FEATURED_PROJECT.title}
            </h2>
            <span className="inline-flex self-start lg:self-auto items-center gap-2 rounded-full bg-[#19171B] text-[#FAF7F2] px-4 py-2 text-xs font-mono-tag uppercase tracking-[0.14em]">
              {FEATURED_PROJECT.subtitle}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Conceptual UI Showcase Visual Placeholder */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardRevealVariant}
            className="lg:col-span-6 rounded-[2.2rem] bg-[#19171B] text-[#FAF7F2] p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_65px_rgba(25,23,27,0.16)]"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#CA0511]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E89BAE]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C5B0F0]" />
              </div>
              <span className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-[#E6DDF7]/75">
                Conceptual Showcase · Interface Illustration
              </span>
            </div>

            {/* Conceptual Interface Composition (no invented tech stack) */}
            <div className="my-8 space-y-5">
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-[#E89BAE] mb-2">
                  Input Communication
                </p>
                <p className="text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed">
                  &ldquo;Design communicate ideas clearly and make every message engaging for
                  readers.&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 text-xs font-mono-tag uppercase tracking-[0.16em] text-[#C5B0F0]">
                <span className="h-px flex-1 bg-white/15" />
                <span>AI Grammar &amp; Tone Refinement</span>
                <span className="h-px flex-1 bg-white/15" />
              </div>

              <div className="rounded-2xl bg-[#E6DDF7] text-[#19171B] p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-[#6B46C1] font-semibold">
                    Refined Professional English
                  </p>
                  <span className="rounded-full bg-[#19171B] text-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-mono-tag">
                    10 Languages
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium leading-relaxed">
                  &ldquo;Design communicates ideas clearly and makes every message engaging for
                  readers.&rdquo;
                </p>
              </div>
            </div>

            <p className="text-xs text-[#FAF7F2]/55 font-mono-tag">
              Combining creative clarity with accessible language technology.
            </p>
          </motion.div>

          {/* Description & Key Capabilities */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="lg:col-span-6 flex flex-col justify-start gap-6"
          >
            <motion.p
              variants={fadeUpVariant}
              className="font-display font-medium text-xl sm:text-2xl leading-[1.48] text-[#19171B]"
            >
              &ldquo;{FEATURED_PROJECT.description}&rdquo;
            </motion.p>

            <div className="grid grid-cols-1 gap-4">
              {FEATURED_PROJECT.features.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <motion.div
                    key={feat.title}
                    variants={cardRevealVariant}
                    className="flex items-start gap-4 rounded-2xl bg-white/90 border border-[#19171B]/10 p-5 transition-transform duration-300 hover:translate-x-1"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#19171B] text-[#E6DDF7]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#19171B] leading-snug">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-[#19171B]/80">
                        {feat.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
