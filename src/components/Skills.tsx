import { motion } from 'framer-motion';
import {
  Clock,
  Compass,
  Figma,
  Layers,
  Lightbulb,
  MessageSquare,
  Palette,
  Users,
  Zap,
} from 'lucide-react';
import { DESIGN_TOOLS, PROFESSIONAL_SKILLS } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

const SKILL_ICONS = [MessageSquare, Users, Lightbulb, Compass, Clock, Zap];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-[#19171B] text-[#FAF7F2] py-24 sm:py-32 overflow-x-clip"
    >
      {/* Ambient Lavender & Crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C5B0F0]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#E89BAE]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/12 pb-6 mb-14"
        >
          <div>
            <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#E89BAE] mb-3">
              02 / DESIGN &amp; PROFESSIONAL SKILLS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1]">
              Tools &amp;{' '}
              <span className="text-[#E6DDF7]">
                Creative Craft
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#FAF7F2]/70">
            Focused digital design tools paired with collaborative and analytical strengths.
          </p>
        </motion.div>

        {/* Digital Design Tools: Canva & Figma */}
        <div className="mb-16">
          <p className="font-mono-tag text-xs uppercase tracking-[0.2em] text-[#E6DDF7]/70 mb-6 flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-[#C5B0F0]" />
            <span>Digital Design Tools</span>
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {DESIGN_TOOLS.map((tool, index) => {
              const Icon = index === 0 ? Palette : Figma;
              return (
                <motion.article
                  key={tool.name}
                  variants={cardRevealVariant}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-[2rem] border border-white/12 bg-white/[0.04] p-8 sm:p-10 overflow-hidden backdrop-blur-sm hover:border-[#E6DDF7]/40 transition-colors"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ backgroundColor: tool.accent }}
                  />

                  <div className="relative flex items-start justify-between gap-4 mb-8">
                    <div
                      className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-[#19171B] shadow-lg"
                      style={{ backgroundColor: tool.accent }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono-tag text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2]/50 border border-white/15 rounded-full px-3 py-1">
                      Design Tool
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FAF7F2] mb-2">
                    {tool.name.toUpperCase()}
                  </h3>
                  <p className="font-display font-medium text-base sm:text-lg text-[#E6DDF7] mb-3">
                    {tool.focus}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#FAF7F2]/75">
                    {tool.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Professional Skills */}
        <div>
          <p className="font-mono-tag text-xs uppercase tracking-[0.2em] text-[#E6DDF7]/70 mb-6">
            Professional Skills
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {PROFESSIONAL_SKILLS.map((skill, idx) => {
              const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
              return (
                <motion.div
                  key={skill.name}
                  variants={cardRevealVariant}
                  whileHover={{ y: -4 }}
                  className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 transition-all duration-300 hover:bg-white/[0.07] hover:border-[#C5B0F0]/40"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6DDF7]/10 text-[#E6DDF7] group-hover:bg-[#E6DDF7] group-hover:text-[#19171B] transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tag text-[11px] text-white/35">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FAF7F2] mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#FAF7F2]/70">{skill.detail}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
