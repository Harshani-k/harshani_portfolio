import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { STUDIO_EASE } from '../utils/animation';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: STUDIO_EASE }}
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto max-w-5xl rounded-full px-5 sm:px-7 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-300 border ${
          scrolled
            ? 'bg-[#19171B]/92 text-[#FAF7F2] border-white/18 shadow-[0_14px_40px_rgba(25,23,27,0.28)] backdrop-blur-xl'
            : 'bg-[#19171B]/65 text-[#FAF7F2] border-white/25 shadow-[0_10px_28px_rgba(25,23,27,0.2)] backdrop-blur-lg'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap font-display text-sm sm:text-base font-bold tracking-tight text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7] rounded-full px-1"
        >
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#CA0511] text-xs font-extrabold">
            H
          </span>
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative inline-block md:px-3 lg:px-4 py-1.5 rounded-full text-xs font-mono-tag font-medium tracking-[0.12em] lg:tracking-[0.14em] whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7] ${
                    isActive
                      ? 'text-[#19171B] font-semibold'
                      : 'text-[#FAF7F2]/92 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#E6DDF7]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#FAF7F2] hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="pointer-events-auto md:hidden mx-auto mt-2.5 max-w-md rounded-3xl bg-[#19171B]/95 border border-white/15 p-4 backdrop-blur-xl shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-mono-tag tracking-[0.16em] transition-colors ${
                        isActive
                          ? 'bg-[#E6DDF7] text-[#19171B] font-semibold'
                          : 'text-[#FAF7F2]/85 hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#CA0511]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
