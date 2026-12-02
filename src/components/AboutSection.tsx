import { Code2, Cpu, Lightbulb, Users } from 'lucide-react';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

const FOCUS_PILLARS = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Pursuing Computer Science and Engineering with an AI & ML specialization at REVA University, building practical projects from optical character recognition to rule-based conversational systems.',
  },
  {
    icon: Code2,
    title: 'Web Application Development',
    description:
      'Designing and engineering responsive web applications with React, Vite, Tailwind CSS, and Supabase that turn ideas into dependable user-facing software.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Problem-Solving',
    description:
      'Combining analytical algorithmic fundamentals with thoughtful design sensibility to build tools that are clear, intuitive, and genuinely useful.',
  },
  {
    icon: Users,
    title: 'Leadership & Student Community',
    description:
      'Active contributor and leader across technology, content, and creative campus initiatives—bridging technical execution with event coordination and team collaboration.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="01"
            eyebrow="About Me"
            title="Engineering with curiosity, clarity, and community spirit."
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative */}
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-300 sm:text-base lg:col-span-5">
              <p>
                I am{' '}
                <span className="font-semibold text-white">
                  Mahalakshmi Gopinath
                </span>
                , a Computer Science and Engineering student specializing in
                Artificial Intelligence and Machine Learning at{' '}
                <span className="text-white">REVA University</span>.
              </p>
              <p>
                My academic and project journey sits at the intersection of
                software development, intelligent systems, and modern web
                application development. Whether building full-stack interfaces
                with React and Supabase or developing Python pipelines for text
                detection and conversational logic, I enjoy taking concepts from
                first principles to working applications.
              </p>
              <p>
                Beyond code, I believe strong engineering grows through active
                collaboration. Through leadership and core team roles across{' '}
                <span className="text-slate-100">AIFI</span>,{' '}
                <span className="text-slate-100">FACE</span>,{' '}
                <span className="text-slate-100">UNDER25</span>, and{' '}
                <span className="text-slate-100">FRACTIONZ</span>, I stay deeply
                engaged in student communities—balancing technical craftsmanship
                with communication, creative coordination, and teamwork.
              </p>
            </div>

            {/* Structured Pillars Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 transition-colors duration-200 hover:border-[#A78BFA]/35"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D14] text-[#A78BFA]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
