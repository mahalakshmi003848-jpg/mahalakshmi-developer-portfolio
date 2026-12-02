import { Briefcase, Bot, ScanText } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="05"
            eyebrow="Experience & Internship"
            title="Hands-on artificial intelligence engineering."
            description="Applying Python, optical character recognition, and rule-based logic in an industry internship setting."
          />

          <div className="relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-[#56D6FF] via-[#A78BFA]/50 to-transparent sm:left-3"
            />

            {EXPERIENCE_DATA.map((item) => (
              <div key={item.id} className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-[21px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#56D6FF] bg-[#0B0D14] sm:-left-[35px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#56D6FF]">
                        <Briefcase className="h-4 w-4" />
                        <span>Industry Internship</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                        {item.organization}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#A78BFA]">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.summary}
                  </p>

                  {/* Internship Project Deliverables */}
                  <div className="mt-7 grid gap-5 border-t border-white/[0.08] pt-6 md:grid-cols-2">
                    {item.projects.map((proj, idx) => {
                      const ProjectIcon = idx === 0 ? Bot : ScanText;
                      return (
                        <div
                          key={proj.name}
                          className="rounded-xl border border-white/[0.07] bg-[#0B0D14]/70 p-5"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-[#56D6FF]">
                              <ProjectIcon className="h-4 w-4" />
                            </span>
                            <h4 className="font-display text-base font-semibold text-white">
                              {proj.name}
                            </h4>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                            {proj.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
