import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
  UserRound,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE_CONFIG } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const hasProfilePhoto =
    Boolean(PROFILE_CONFIG.profileImageUrl.trim()) && !imageError;

  const handleResumeDownload = async () => {
    setDownloading(true);
    setResumeStatus(null);
    const result = await downloadResumePdf(
      PROFILE_CONFIG.resumeAssetPath,
      PROFILE_CONFIG.resumeFileName
    );
    setDownloading(false);

    if (result.status === 'downloaded') {
      setResumeStatus('Resume download started.');
    } else {
      setResumeStatus(result.message);
    }
  };

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle architectural ambient gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#A78BFA]/[0.07] blur-[120px]" />
        <div className="absolute bottom-0 -left-28 h-[360px] w-[360px] rounded-full bg-[#56D6FF]/[0.05] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <motion.div
            {...containerMotion}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400">
              <span className="text-[#56D6FF]">REVA University</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>B.Tech CSE (AI &amp; ML)</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="font-mono tabular-nums text-slate-300">
                2025–2029
              </span>
            </div>

            <p className="font-display text-sm font-semibold tracking-[0.18em] text-[#A78BFA] uppercase sm:text-base">
              {PROFILE_CONFIG.name}
            </p>

            <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-white leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
              {PROFILE_CONFIG.headline}
            </h1>

            <p className="mt-5 text-base font-medium text-slate-200 sm:text-lg">
              {PROFILE_CONFIG.professionalTitle}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {PROFILE_CONFIG.introduction}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#A78BFA] px-5 py-2.5 text-sm font-semibold text-[#0B0D14] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#B89EFF]"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={downloading}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#141824] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#56D6FF]/50 hover:bg-[#1A1F2E] disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-[#56D6FF]" />
                <span>{downloading ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/25 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {resumeStatus && (
              <p
                role="status"
                className="mt-3 max-w-xl text-xs leading-relaxed text-[#56D6FF]"
              >
                {resumeStatus}
              </p>
            )}

            {/* Direct Social Profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6">
              <a
                href={PROFILE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahalakshmi Gopinath on GitHub"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-slate-200 transition-colors group-hover:border-[#A78BFA]/50 group-hover:text-[#A78BFA]">
                  <FaGithub className="h-4 w-4" />
                </span>
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A78BFA]" />
              </a>

              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahalakshmi Gopinath on LinkedIn"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-slate-200 transition-colors group-hover:border-[#56D6FF]/50 group-hover:text-[#56D6FF]">
                  <FaLinkedinIn className="h-4 w-4" />
                </span>
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#56D6FF]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Configurable Profile Image Container */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141824] p-6 sm:p-8">
              {/* Top caption inside portrait frame */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-medium text-slate-200">
                  Developer Profile
                </span>
                <span className="font-mono text-slate-400 tabular-nums">
                  CSE · AI &amp; ML
                </span>
              </div>

              {/* Portrait image OR clean configurable placeholder */}
              <div className="my-6 flex flex-1 items-center justify-center">
                {hasProfilePhoto ? (
                  <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#0B0D14]">
                    <img
                      src={PROFILE_CONFIG.profileImageUrl}
                      alt={PROFILE_CONFIG.profileImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-[center_35%] scale-[1.8] origin-[50%_35%]"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[4/5] w-full max-w-[320px] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-white/15 bg-gradient-to-b from-[#0B0D14] to-[#111522] p-6 text-center">
                    {/* Subtle geometric orbital ring */}
                    <motion.div
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion ? undefined : { rotate: 360 }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 38,
                              repeat: Infinity,
                              ease: 'linear',
                            }
                      }
                      className="pointer-events-none absolute h-52 w-52 rounded-full border border-[#A78BFA]/20"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-36 w-36 rounded-full border border-[#56D6FF]/15"
                    />

                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#141824] shadow-lg">
                      <span className="font-display text-2xl font-semibold tracking-tight text-white">
                        MG
                      </span>
                    </div>

                    <div className="relative mt-5 space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                        <UserRound className="h-3.5 w-3.5 text-[#A78BFA]" />
                        <span>Configurable Profile Portrait</span>
                      </p>
                      <p className="mx-auto max-w-[210px] text-[12px] leading-relaxed text-slate-400">
                        Add your photo path in{' '}
                        <code className="font-mono text-[11px] text-[#56D6FF]">
                          profileImageUrl
                        </code>{' '}
                        to display your portrait here.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom summary inside portrait container */}
              <div className="border-t border-white/[0.08] pt-4">
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-slate-400">Academic Focus</span>
                  <span className="font-medium text-slate-200">
                    Artificial Intelligence &amp; Web Systems
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual anchor strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#0E111B] px-5 py-4">
            <p className="text-xs text-slate-400">University</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              REVA University · B.Tech
            </p>
          </div>
          <div className="bg-[#0E111B] px-5 py-4">
            <p className="text-xs text-slate-400">Academic Standing</p>
            <p className="mt-1 font-mono text-sm font-medium text-[#56D6FF] tabular-nums">
              CGPA 9.0 · 2025–2029
            </p>
          </div>
          <div className="bg-[#0E111B] px-5 py-4">
            <p className="text-xs text-slate-400">Industry Internship</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              DecodeLabs · AI Intern
            </p>
          </div>
          <div className="bg-[#0E111B] px-5 py-4">
            <p className="text-xs text-slate-400">Campus Leadership</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              AIFI · FACE · UNDER25 · FRACTIONZ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
