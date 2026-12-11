import { PROFILE } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="bg-[#19171B] text-[#FAF7F2] border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-tag uppercase tracking-[0.14em] text-white/60">
        <div className="flex items-center gap-2.5 text-[#FAF7F2]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#CA0511] text-[11px] font-bold">
            H
          </span>
          <span>{PROFILE.name}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/65">Graphic &amp; Creative Designer</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <span>{PROFILE.shortLocation}</span>
          <span className="text-white/30">·</span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[#E6DDF7] hover:text-white transition-colors"
          >
            {PROFILE.email}
          </a>
          <span className="text-white/30">·</span>
          <SocialLinks variant="footer" />
        </div>
      </div>
    </footer>
  );
}
