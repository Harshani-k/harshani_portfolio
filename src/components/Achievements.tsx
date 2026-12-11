import { motion } from 'framer-motion';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

export function Achievements() {
  return (
    <section className="relative bg-[#19171B] text-[#FAF7F2] py-20 sm:py-24 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/12 pb-6 mb-12"
        >
          <div>
            <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#E89BAE] mb-3">
              07 / ACHIEVEMENTS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Cultural &amp; Academic{' '}
              <span className="text-[#E6DDF7]">Highlights</span>
            </h2>
          </div>
          <span className="font-mono-tag text-xs uppercase tracking-[0.16em] text-white/50">
            2025 Milestones
          </span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {ACHIEVEMENTS.map((ach, index) => (
            <motion.article
              key={ach.id}
              variants={cardRevealVariant}
              whileHover={{ y: -4 }}
              className="rounded-[2rem] border border-white/12 bg-white/[0.04] p-7 sm:p-9 transition-colors hover:border-[#E6DDF7]/35"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E6DDF7] text-[#19171B] px-3.5 py-1 text-[11px] font-mono-tag font-semibold uppercase tracking-[0.14em]">
                  <Sparkles className="h-3 w-3 text-[#CA0511]" />
                  <span>{ach.role}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tag text-xs text-[#E89BAE]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{ach.date}</span>
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAF7F2] mb-2">
                {ach.title}
              </h3>

              <p className="inline-flex items-center gap-1.5 text-sm text-[#E6DDF7]/85 mb-3">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5B0F0]" />
                <span>{ach.venue}</span>
              </p>

              <p className="text-sm leading-relaxed text-[#FAF7F2]/70 border-t border-white/10 pt-3 mt-1">
                0{index + 1} · {ach.note}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
