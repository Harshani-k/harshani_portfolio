import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { STUDIO_EASE } from '../utils/animation';
import { CursorTrackingCharacter } from './CursorTrackingCharacter';
import { SocialLinks } from './SocialLinks';

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-x-clip bg-[#7F0C0F] text-[#FAF7F2] pt-28 pb-14 sm:pt-32 lg:pt-28 lg:pb-16 flex flex-col justify-between"
    >
      {/* Subtle tonal depth on the lower-left keeping #7F0C0F exact behind the character stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,rgba(25,23,27,0.28),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Typography Column */}
          <div className="relative z-20 lg:col-span-6 order-2 lg:order-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: STUDIO_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 bg-[#19171B]/25 px-4 py-1.5 text-[11px] font-mono-tag uppercase tracking-[0.2em] text-[#E6DDF7] backdrop-blur-sm mb-7"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E89BAE]" />
              <span>HELLO, I&apos;M</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: STUDIO_EASE }}
              className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.04] text-[#FAF7F2]"
            >
              HARSHANI <span className="text-[#E6DDF7]">K</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: STUDIO_EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#E6DDF7]">
                Graphic Designer
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E89BAE]" />
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF7F2]">
                Creative Designer
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: STUDIO_EASE }}
              className="mt-7 max-w-lg text-base sm:text-lg leading-[1.7] text-[#FAF7F2]/92"
            >
              &ldquo;{PROFILE.heroIntro}&rdquo;
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: STUDIO_EASE }}
              className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                data-cursor="magnetic"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-3.5 text-sm font-semibold text-[#19171B] shadow-[0_12px_30px_rgba(25,23,27,0.22)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#E6DDF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                data-cursor="magnetic"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/45 bg-[#19171B]/25 px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition-all duration-300 hover:bg-[#19171B]/45 hover:border-[#E6DDF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7]"
              >
                <Mail className="h-4 w-4 text-[#E6DDF7]" />
                <span>Let&apos;s Connect</span>
              </button>

              <span aria-hidden="true" className="hidden sm:block h-6 w-px bg-[#FAF7F2]/25" />

              <SocialLinks variant="hero" />
            </motion.div>
          </div>

          {/* Interactive 3D Character Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: STUDIO_EASE }}
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
          >
            <CursorTrackingCharacter />
          </motion.div>
        </div>

        {/* Bottom Studio Meta Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.42 }}
          className="mt-12 lg:mt-14 pt-6 border-t border-[#FAF7F2]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] sm:text-xs font-mono-tag uppercase tracking-[0.14em] text-[#FAF7F2]/85"
        >
          <div className="inline-flex items-center gap-2 whitespace-nowrap">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6DDF7]" />
            <span>{PROFILE.location}</span>
          </div>
          <div className="whitespace-nowrap text-[#E6DDF7]/90">
            Canva · Figma · Visual Storytelling
          </div>
        </motion.div>
      </div>

      {/* Seamless editorial transition edge into warm off-white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#FAF7F2]/15 to-transparent"
      />
    </section>
  );
}
