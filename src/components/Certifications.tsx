import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant, staggerContainer } from '../utils/animation';

export function Certifications() {
  return (
    <section className="relative bg-[#FAF7F2] text-[#19171B] pb-24 sm:pb-32 studio-grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="border-b border-[#19171B]/12 pb-6 mb-12"
        >
          <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
            06 / CERTIFICATIONS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Verified Learning &amp;{' '}
            <span className="text-[#6B46C1]">Credentials</span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              variants={cardRevealVariant}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-[2rem] bg-white border border-[#19171B]/10 p-8 sm:p-10 shadow-[0_12px_36px_rgba(25,23,27,0.05)] overflow-hidden hover:border-[#19171B]/30 transition-all"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 h-36 w-36 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
                style={{ backgroundColor: cert.accent }}
              />

              <div className="relative flex items-center justify-between gap-4 mb-8">
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#19171B]"
                  style={{ backgroundColor: cert.accent }}
                >
                  <Award className="h-5 w-5" />
                </div>
                <span className="font-mono-tag text-xs uppercase tracking-[0.18em] text-[#19171B]/50">
                  Certificate 0{idx + 1}
                </span>
              </div>

              <h3 className="relative font-display text-xl sm:text-2xl font-bold leading-snug text-[#19171B] mb-3">
                {cert.title}
              </h3>

              <div className="relative flex items-center justify-between pt-4 border-t border-[#19171B]/10 text-sm">
                <span className="font-display font-semibold text-base text-[#6B46C1]">
                  {cert.issuer}
                </span>
                <span className="rounded-full bg-[#FAF7F2] border border-[#19171B]/10 px-3 py-1 font-mono-tag text-[11px] uppercase tracking-[0.14em] text-[#19171B]/75">
                  {cert.tool}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
