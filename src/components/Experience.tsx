import { motion } from 'framer-motion';
import { Briefcase, Calendar, Check } from 'lucide-react';
import { INTERNSHIP_EXPERIENCE } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-[#FAF7F2] text-[#19171B] py-24 sm:py-32 studio-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="border-b border-[#19171B]/12 pb-6 mb-14"
        >
          <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
            05 / INTERNSHIP EXPERIENCE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1]">
            Professional{' '}
            <span className="text-[#6B46C1]">Journey</span>
          </h2>
        </motion.div>

        {/* Clean Timeline Layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardRevealVariant}
          className="relative pl-8 sm:pl-12 border-l-2 border-[#19171B]/15 max-w-4xl"
        >
          {/* Timeline marker */}
          <span
            aria-hidden="true"
            className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#CA0511] ring-4 ring-[#FAF7F2]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FAF7F2]" />
          </span>

          <div className="rounded-[2rem] bg-white border border-[#19171B]/10 p-7 sm:p-10 shadow-[0_16px_45px_rgba(25,23,27,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono-tag uppercase tracking-[0.16em] text-[#6B46C1] mb-2">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{INTERNSHIP_EXPERIENCE.company}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#19171B]">
                  {INTERNSHIP_EXPERIENCE.position}
                </h3>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE6FA] px-4 py-2 text-xs font-mono-tag font-medium text-[#19171B]">
                <Calendar className="h-3.5 w-3.5 text-[#6B46C1]" />
                <span>{INTERNSHIP_EXPERIENCE.duration}</span>
              </span>
            </div>

            <p className="font-mono-tag text-[11px] uppercase tracking-[0.18em] text-[#19171B]/55 mb-4">
              Key Responsibilities
            </p>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {INTERNSHIP_EXPERIENCE.responsibilities.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUpVariant}
                  className="flex items-start gap-3 rounded-2xl bg-[#FAF7F2] border border-[#19171B]/8 px-4 py-3.5"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#19171B] text-[#E6DDF7]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm sm:text-base text-[#19171B]/85">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
