import { Award, BadgeCheck, BookOpen } from 'lucide-react';
import { ACHIEVEMENTS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function CredentialsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="07"
            eyebrow="Certifications & Achievements"
            title="Verified coursework and academic milestones."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Certifications Column */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-300">
                <BookOpen className="h-4 w-4 text-[#A78BFA]" />
                <span>Certifications</span>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-medium text-[#56D6FF]">
                          {cert.provider}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                          {cert.focus}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D14] text-[#A78BFA]">
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Column */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-300">
                <Award className="h-4 w-4 text-[#56D6FF]" />
                <span>Achievements</span>
              </div>

              <div className="space-y-4">
                {ACHIEVEMENTS_DATA.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#141824] p-6 transition-colors duration-200 hover:border-white/20"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {achievement.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {achievement.context}
                      </p>
                    </div>

                    {achievement.metric ? (
                      <span className="shrink-0 font-mono text-2xl font-semibold text-[#56D6FF] tabular-nums">
                        {achievement.metric}
                      </span>
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D14] text-[#56D6FF]">
                        <Award className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
