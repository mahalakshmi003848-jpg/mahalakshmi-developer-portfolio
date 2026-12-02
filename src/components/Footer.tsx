import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0D14] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE_CONFIG.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {currentYear} {PROFILE_CONFIG.name} · REVA University · Computer
            Science &amp; Engineering (AI &amp; ML)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-slate-300 transition-colors hover:border-[#A78BFA]/50 hover:text-white"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-slate-300 transition-colors hover:border-[#56D6FF]/50 hover:text-white"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#141824] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
