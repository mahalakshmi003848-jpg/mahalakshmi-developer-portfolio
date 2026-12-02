import { useState } from 'react';
import { Award } from 'lucide-react';
import { LEADERSHIP_ORGANIZATIONS } from '../data/portfolioData';
import { LeadershipOrganization } from '../types/portfolio';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

function OrganizationEmblem({ org }: { org: LeadershipOrganization }) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (org.logoUrl && !logoFailed) {
    return (
      <img
        src={org.logoUrl}
        alt={`${org.organization} logo`}
        referrerPolicy="no-referrer"
        onError={() => setLogoFailed(true)}
        className="h-12 w-12 rounded-xl border border-white/10 bg-[#0B0D14] object-contain p-1.5"
      />
    );
  }

  const accentStroke =
    org.accentColor === 'violet' ? '#A78BFA' : '#56D6FF';

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D14]"
    >
      {org.emblemKey === 'aifi' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <circle cx="16" cy="16" r="10" stroke={accentStroke} strokeWidth="1.75" />
          <path
            d="M11 20L16 10L21 20M13 17H19"
            stroke="#F8FAFC"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {org.emblemKey === 'face' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <polygon
            points="16,5 27,16 16,27 5,16"
            stroke={accentStroke}
            strokeWidth="1.75"
          />
          <circle cx="16" cy="16" r="3.5" stroke="#F8FAFC" strokeWidth="1.75" />
        </svg>
      )}
      {org.emblemKey === 'under25' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <rect
            x="6"
            y="6"
            width="20"
            height="20"
            rx="4"
            stroke={accentStroke}
            strokeWidth="1.75"
          />
          <path
            d="M11 12V17C11 19.2 12.6 20.5 14.5 20.5C16.4 20.5 18 19.2 18 17V12"
            stroke="#F8FAFC"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="21.5" cy="19.5" r="1.5" fill={accentStroke} />
        </svg>
      )}
      {org.emblemKey === 'fractionz' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M7 18V14M11.5 22V10M16 25V7M20.5 20V12M25 17V15"
            stroke={accentStroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="06"
            eyebrow="Leadership & Campus Involvement"
            title="Leading across technology, content, and creative communities."
            description="Building collaborative momentum across student organizations, technical events, and creative teams."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {LEADERSHIP_ORGANIZATIONS.map((org) => {
              const accentText =
                org.accentColor === 'violet'
                  ? 'text-[#A78BFA]'
                  : 'text-[#56D6FF]';
              const hoverBorder =
                org.accentColor === 'violet'
                  ? 'hover:border-[#A78BFA]/45'
                  : 'hover:border-[#56D6FF]/45';

              return (
                <article
                  key={org.id}
                  className={`flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141824] p-6 transition-colors duration-200 sm:p-7 ${hoverBorder}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <OrganizationEmblem org={org} />
                        <div>
                          <h3 className="font-display text-xl font-semibold text-white">
                            {org.organization}
                          </h3>
                          <p className={`mt-0.5 text-sm font-medium ${accentText}`}>
                            {org.role}
                          </p>
                        </div>
                      </div>

                      {org.badgeText && (
                        <span className="text-right font-mono text-[11px] font-medium text-[#56D6FF]">
                          {org.badgeText}
                        </span>
                      )}
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-300">
                      {org.description}
                    </p>

                    {org.highlight && (
                      <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-3.5 text-xs font-medium text-white">
                        <Award className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                        <span>{org.highlight}</span>
                      </div>
                    )}
                  </div>

                  {/* Clean unboxed focus areas */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.06] pt-4 text-xs text-slate-400">
                    {org.focusAreas.map((area, idx) => (
                      <span key={area} className="inline-flex items-center gap-2.5">
                        <span className="text-slate-300">{area}</span>
                        {idx < org.focusAreas.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
