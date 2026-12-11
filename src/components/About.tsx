import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[#FAF7F2] text-[#19171B] py-24 sm:py-32 studio-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#19171B]/12 pb-6 mb-14"
        >
          <div>
            <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
              01 / ABOUT ME
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1]">
              Designing with{' '}
              <span className="text-[#6B46C1]">
                Clarity &amp; Purpose
              </span>
            </h2>
          </div>
          <p className="font-mono-tag text-xs uppercase tracking-[0.16em] text-[#19171B]/60">
            {PROFILE.shortLocation}
          </p>
        </motion.div>

        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Visual Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardRevealVariant}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative rounded-[2rem] bg-[#7F0C0F] p-4 sm:p-5 shadow-[0_24px_60px_rgba(25,23,27,0.12)] overflow-hidden">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#7F0C0F]">
                <img
                  src="/frames/center.webp"
                  alt="Harshani K — Graphic Designer and Creative Designer anime portrait"
                  className="w-full aspect-[16/9] object-contain object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[#FAF7F2] px-1">
                <div>
                  <p className="font-display text-lg font-bold tracking-tight">{PROFILE.name}</p>
                  <p className="text-xs text-[#E6DDF7] font-mono-tag uppercase tracking-[0.14em]">
                    Graphic &amp; Creative Designer
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#19171B]/30 px-3 py-1 text-[11px] font-mono-tag text-[#FAF7F2] border border-white/15">
                  <MapPin className="h-3 w-3 text-[#E89BAE]" />
                  Coimbatore
                </span>
              </div>
            </div>

            {/* Education Card */}
            <div className="rounded-3xl bg-[#EDE6FA] border border-[#19171B]/10 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#19171B] text-[#E6DDF7]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-tag text-[11px] uppercase tracking-[0.18em] text-[#6B46C1] mb-1">
                    Education · {PROFILE.education.status}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#19171B]">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#19171B]/75">{PROFILE.education.institution}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:col-span-7 space-y-8"
          >
            <motion.blockquote
              variants={fadeUpVariant}
              className="font-display font-medium text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.5] text-[#19171B] border-l-4 border-[#CA0511] pl-6"
            >
              &ldquo;{PROFILE.professionalIntro}&rdquo;
            </motion.blockquote>

            <motion.div variants={fadeUpVariant} className="space-y-5 text-base sm:text-lg leading-relaxed text-[#19171B]/80">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Core Creative Pillars */}
            <motion.div variants={fadeUpVariant} className="pt-4">
              <p className="font-mono-tag text-xs uppercase tracking-[0.2em] text-[#19171B]/55 mb-4 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#CA0511]" />
                <span>Creative Focus &amp; Mindset</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PROFILE.aboutHighlights.map((pill, idx) => (
                  <div
                    key={pill}
                    className={`rounded-2xl px-4 py-3.5 border border-[#19171B]/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                      idx % 3 === 0
                        ? 'bg-[#E6DDF7]/70'
                        : idx % 3 === 1
                          ? 'bg-[#F7DCE4]/60'
                          : 'bg-white'
                    }`}
                  >
                    <span className="block font-mono-tag text-[10px] text-[#19171B]/45 mb-1">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#19171B]">
                      {pill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
