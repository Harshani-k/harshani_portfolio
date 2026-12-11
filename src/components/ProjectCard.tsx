import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { STUDIO_EASE } from '../utils/animation';

interface ProjectCardProps {
  project: PortfolioItem;
  index: number;
  onSelect: (project: PortfolioItem) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, delay: index * 0.04, ease: STUDIO_EASE },
      }}
      exit={{ opacity: 0, transition: { duration: 0.14 } }}
      className="group break-inside-avoid mb-6 sm:mb-8"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor="magnetic"
        data-cursor-label="VIEW"
        className={`w-full text-left rounded-[2rem] bg-white p-3.5 sm:p-4 transition-all duration-500 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA0511] ${
          project.featured
            ? 'border-2 border-[#CA0511]/30 shadow-[0_18px_48px_rgba(202,5,17,0.08)] hover:shadow-[0_26px_60px_rgba(202,5,17,0.16)]'
            : 'border border-[#19171B]/10 shadow-[0_12px_35px_rgba(25,23,27,0.05)] hover:shadow-[0_24px_55px_rgba(25,23,27,0.12)]'
        }`}
      >
        {/* Original Artwork Preserving Native Aspect Ratio */}
        <div className="relative w-full overflow-hidden rounded-[1.45rem] bg-[#F3EFE8] border border-[#19171B]/8">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19171B]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] text-[#19171B] px-3.5 py-1.5 text-[11px] font-mono-tag font-medium uppercase tracking-[0.12em] shadow-md">
              <span>Inspect Artwork</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Metadata below artwork */}
        <div className="px-2 pt-4 pb-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#19171B] text-[#FAF7F2] px-2.5 py-0.5 text-[9px] font-mono-tag uppercase tracking-[0.12em]">
                  <Sparkles className="h-2.5 w-2.5 text-[#E89BAE]" />
                  <span>Featured</span>
                </span>
              )}
              <span className="font-mono-tag text-[10px] uppercase tracking-[0.15em] text-[#CA0511]">
                {project.category}
              </span>
            </div>
            <span className="font-mono-tag text-[10px] uppercase tracking-[0.12em] text-[#19171B]/50">
              {project.formatTag}
            </span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#19171B] group-hover:text-[#CA0511] transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#19171B]/75">{project.description}</p>
          <div className="mt-3 pt-2.5 border-t border-[#19171B]/8 flex items-center justify-between gap-2">
            <span className="font-mono-tag text-[10px] uppercase tracking-[0.14em] text-[#19171B]/50">
              Tools Used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-[#EDE6FA] px-2.5 py-0.5 text-[10px] font-mono-tag font-medium uppercase tracking-[0.12em] text-[#19171B]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
