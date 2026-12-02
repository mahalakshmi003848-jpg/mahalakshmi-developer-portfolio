import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="02"
            eyebrow="Education"
            title="Academic foundation in Computer Science and AI."
          />

          <div className="relative pl-6 sm:pl-10">
            {/* Editorial vertical timeline line */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-[#A78BFA] via-[#56D6FF]/50 to-transparent sm:left-3"
            />

            {EDUCATION_DATA.map((edu) => (
              <div key={edu.institution} className="relative">
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-[21px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#A78BFA] bg-[#0B0D14] sm:-left-[35px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#56D6FF]" />
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                        <GraduationCap className="h-4 w-4 text-[#A78BFA]" />
                        <span className="font-mono tabular-nums text-[#56D6FF]">
                          {edu.period}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span>{edu.location}</span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                        {edu.institution}
                      </h3>

                      <p className="text-base font-medium text-slate-200">
                        {edu.degree}
                      </p>

                      <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                        {edu.specialization}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-xl border border-white/10 bg-[#0B0D14] px-6 py-4 md:text-right">
                      <p className="text-xs font-medium text-slate-400">
                        Cumulative GPA
                      </p>
                      <p className="mt-1 font-mono text-3xl font-semibold text-white tabular-nums">
                        {edu.cgpa}
                      </p>
                    </div>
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
