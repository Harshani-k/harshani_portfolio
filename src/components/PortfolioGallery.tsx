import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolioData';
import { fadeUpVariant, STUDIO_EASE } from '../utils/animation';
import { ProjectCard } from './ProjectCard';

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Works');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filteredProjects =
    activeCategory === 'All Works'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenProject = (project: PortfolioItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseProject();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative bg-[#FAF7F2] text-[#19171B] py-24 sm:py-32 studio-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#19171B]/12 pb-8 mb-10"
        >
          <div>
            <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
              03 / CREATIVE PORTFOLIO
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Selected Creative Works
            </h2>
            <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#19171B]/75">
              A collection of creative explorations, visual ideas and design concepts.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#EDE6FA] border border-[#19171B]/10 px-4 py-2.5 text-xs font-mono-tag uppercase tracking-[0.14em] text-[#19171B]">
            <Layers className="h-3.5 w-3.5 text-[#6B46C1]" />
            <span>{PORTFOLIO_ITEMS.length} Original Artworks · 5 Disciplines</span>
          </div>
        </motion.div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter creative works by category"
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="portfolio-grid"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA0511] ${isSelected
                  ? 'text-[#FAF7F2]'
                  : 'bg-white text-[#19171B]/75 border border-[#19171B]/12 hover:border-[#19171B]/35 hover:text-[#19171B]'
                  }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#19171B]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Gallery Preserving Original Aspect Ratios */}
        <AnimatePresence mode="wait">
          <motion.div
            id="portfolio-grid"
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: STUDIO_EASE } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
            className="columns-1 md:columns-2 lg:columns-3 gap-6 sm:gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={handleOpenProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-Screen Image Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#19171B]/90 backdrop-blur-md p-4 sm:p-8"
            onClick={handleCloseProject}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.3, ease: STUDIO_EASE },
              }}
              exit={{ opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.16 } }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-[#FAF7F2] text-[#19171B] shadow-2xl border border-white/20"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseProject}
                aria-label="Close project preview"
                className="sticky top-4 float-right mr-4 mt-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#19171B] text-[#FAF7F2] hover:bg-[#CA0511] transition-colors shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA0511]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* High-Quality Full Artwork Area */}
              <div className="p-4 sm:p-7 clear-both">
                <div className="rounded-[1.5rem] bg-[#ECE7DF] border border-[#19171B]/8 p-3 sm:p-6 flex items-center justify-center">
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.imageAlt}
                    className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-sm"
                  />
                </div>
              </div>

              {/* Project Metadata */}
              <div className="px-6 sm:px-10 pb-8 sm:pb-10 pt-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  {selectedProject.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#19171B] text-[#FAF7F2] px-3 py-1 text-[10px] font-mono-tag uppercase tracking-[0.14em]">
                      <Sparkles className="h-3 w-3 text-[#E89BAE]" />
                      <span>Featured Work</span>
                    </span>
                  )}
                  <span className="font-mono-tag text-xs uppercase tracking-[0.16em] text-[#CA0511]">
                    {selectedProject.category}
                  </span>
                  <span className="text-[#19171B]/30">•</span>
                  <span className="font-mono-tag text-xs uppercase tracking-[0.14em] text-[#19171B]/60">
                    {selectedProject.formatTag} · {selectedProject.dimensionsLabel}
                  </span>
                  <span className="text-[#19171B]/30">•</span>
                  <span className="rounded-full bg-[#EDE6FA] px-2.5 py-0.5 text-[10px] font-mono-tag font-medium uppercase tracking-[0.12em] text-[#19171B]">
                    Tools: {selectedProject.tools.join(', ')}
                  </span>
                </div>
                <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold">
                  {selectedProject.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#19171B]/80 max-w-3xl">
                  {selectedProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
