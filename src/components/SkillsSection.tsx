import { useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  SiC,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

function SkillIcon({ iconKey }: { iconKey: string }) {
  const iconClass = 'h-4 w-4 shrink-0';
  switch (iconKey) {
    case 'python':
      return <SiPython className={`${iconClass} text-[#56D6FF]`} />;
    case 'c':
      return <SiC className={`${iconClass} text-[#A78BFA]`} />;
    case 'javascript':
      return <SiJavascript className={`${iconClass} text-[#56D6FF]`} />;
    case 'react':
      return <SiReact className={`${iconClass} text-[#56D6FF]`} />;
    case 'html5':
      return <SiHtml5 className={`${iconClass} text-[#A78BFA]`} />;
    case 'css3':
      return <SiCss className={`${iconClass} text-[#56D6FF]`} />;
    case 'tailwind':
      return <SiTailwindcss className={`${iconClass} text-[#56D6FF]`} />;
    case 'supabase':
      return <SiSupabase className={`${iconClass} text-[#56D6FF]`} />;
    case 'sql':
      return <Database className={`${iconClass} text-[#A78BFA]`} />;
    case 'git':
      return <SiGit className={`${iconClass} text-[#A78BFA]`} />;
    case 'github':
      return <SiGithub className={`${iconClass} text-slate-200`} />;
    case 'vscode':
      return <VscVscode className={`${iconClass} text-[#56D6FF]`} />;
    case 'vite':
      return <SiVite className={`${iconClass} text-[#A78BFA]`} />;
    case 'ai':
      return <Sparkles className={`${iconClass} text-[#A78BFA]`} />;
    case 'ml':
      return <BrainCircuit className={`${iconClass} text-[#56D6FF]`} />;
    case 'dsa':
      return <Network className={`${iconClass} text-[#A78BFA]`} />;
    case 'web':
      return <Globe className={`${iconClass} text-[#56D6FF]`} />;
    default:
      return <Code2 className={`${iconClass} text-slate-300`} />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              indexNumber="03"
              eyebrow="Technical Skills"
              title="Languages, frameworks, tools, and areas of focus."
              description="Structured around practical engineering fundamentals and modern web and AI development."
            />

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="mb-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#141824] p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#A78BFA] text-[#0B0D14]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                All Categories
              </button>
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-[#A78BFA] text-[#0B0D14]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141824] p-6 transition-colors duration-200 hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <Terminal className="h-4 w-4 text-slate-500" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#0B0D14]/70 px-3.5 py-2.5 transition-colors duration-150 hover:border-[#A78BFA]/40 hover:bg-[#0B0D14]"
                      >
                        <SkillIcon iconKey={skill.iconKey} />
                        <span className="text-sm font-medium text-slate-200 transition-colors group-hover:text-white">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
