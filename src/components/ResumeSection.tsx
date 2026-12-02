import { useState } from 'react';
import { Download, FileText, Info } from 'lucide-react';
import {
  EDUCATION_DATA,
  PROFILE_CONFIG,
  PROJECTS_DATA,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function ResumeSection() {
  const [downloading, setDownloading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'info' | 'error' | 'success';
    text: string;
  } | null>(null);

  const education = EDUCATION_DATA[0];

  const handleDownloadClick = async () => {
    setDownloading(true);
    setFeedback(null);
    const result = await downloadResumePdf(
      PROFILE_CONFIG.resumeAssetPath,
      PROFILE_CONFIG.resumeFileName
    );
    setDownloading(false);

    if (result.status === 'downloaded') {
      setFeedback({
        type: 'success',
        text: 'Your download of Mahalakshmi_Gopinath_Resume.pdf has started.',
      });
    } else if (result.status === 'missing') {
      setFeedback({
        type: 'info',
        text: result.message,
      });
    } else {
      setFeedback({
        type: 'error',
        text: result.message,
      });
    }
  };

  return (
    <section
      id="resume"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="08"
            eyebrow="Curriculum Vitae"
            title="Resume overview and PDF download."
            description="Configured to download the actual resume PDF directly from the project assets."
          />

          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Editorial Document Preview */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {PROFILE_CONFIG.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {PROFILE_CONFIG.professionalTitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#56D6FF]">
                  {PROFILE_CONFIG.email}
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                    Education
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {education.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {education.degree} · CSE (AI &amp; ML)
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                    {education.period} · CGPA {education.cgpa}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                    Internship
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    DecodeLabs
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Artificial Intelligence Internship
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Rule-Based AI Chatbot · OCR Text Detection
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                    Core Stack
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Python · C · JavaScript · React.js · Tailwind CSS · Supabase · SQL · Git · Vite
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                    Featured Projects ({PROJECTS_DATA.length})
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    TaskFlow · SpendWise · Campus Connect · IPL Ticket Booking · OCR Text Detection · Rule-Based AI Chatbot
                  </p>
                </div>
              </div>
            </div>

            {/* Download Action Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#A78BFA]/30 bg-[#0B0D14] text-[#A78BFA]">
                  <FileText className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  Download Resume PDF
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  Access a complete printable copy of Mahalakshmi Gopinath&apos;s
                  education, internship experience, technical skills, projects,
                  and campus leadership.
                </p>

                <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0B0D14]/80 px-4 py-3">
                  <p className="text-[11px] text-slate-400">
                    Configured Asset Path
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-200 break-all">
                    {PROFILE_CONFIG.resumeAssetPath}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  disabled={downloading}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#A78BFA] px-5 py-3 text-sm font-semibold text-[#0B0D14] transition-all duration-150 hover:bg-[#B89EFF] disabled:opacity-60"
                >
                  <Download className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
                  <span>
                    {downloading ? 'Verifying PDF...' : 'Download Resume'}
                  </span>
                </button>

                {feedback && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                      feedback.type === 'error'
                        ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                        : feedback.type === 'success'
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-[#56D6FF]/30 bg-[#56D6FF]/10 text-slate-200'
                    }`}
                  >
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#56D6FF]" />
                    <span>{feedback.text}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
