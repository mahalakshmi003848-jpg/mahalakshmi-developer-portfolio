import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Layers,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Applications',
  'AI & Computer Vision',
];

function ProjectPreviewMedia({
  src,
  alt,
  title,
  subtitle,
  fit = 'cover',
  className = '',
}: {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141824] via-[#0B0D14] to-[#1A1F2E] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141824] text-[#A78BFA]">
          <Layers className="h-6 w-6" />
        </div>
        <p className="font-display text-base font-semibold text-white">
          {title}
        </p>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full ${
        fit === 'contain'
          ? 'object-contain bg-[#0B0D14]'
          : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
      } ${className}`}
    />
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [cardPreviewIndex, setCardPreviewIndex] = useState<
    Record<string, number>
  >({});
  const [modalScreenshotIndex, setModalScreenshotIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  const openProjectModal = (project: ProjectItem, initialIndex = 0) => {
    setSelectedProject(project);
    setModalScreenshotIndex(initialIndex);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              indexNumber="04"
              eyebrow="Featured Projects"
              title="Selected applications across web engineering and AI."
              description="Each project translates practical problems into structured interfaces, backend workflows, or Python intelligence pipelines."
            />

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="mb-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#141824] p-1.5"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeCategory === category
                      ? 'bg-[#A78BFA] text-[#0B0D14]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Showcase Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const screenshots = project.screenshots;
              const activeIndex = cardPreviewIndex[project.id] ?? 0;
              const activeShot =
                screenshots && screenshots[activeIndex]
                  ? screenshots[activeIndex]
                  : null;
              const currentSrc = activeShot?.src ?? project.previewImage;
              const currentAlt = activeShot?.alt ?? project.previewAlt;

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 16 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion
                      ? 0
                      : Math.min(index * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141824] transition-colors duration-200 hover:border-[#A78BFA]/40"
                >
                  {/* Visual Preview */}
                  <button
                    type="button"
                    onClick={() => openProjectModal(project, activeIndex)}
                    aria-label={`Inspect ${project.title} project details`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#0B0D14] text-left focus-visible:outline-none"
                  >
                    <ProjectPreviewMedia
                      src={currentSrc}
                      alt={currentAlt}
                      title={project.title}
                      subtitle={project.subtitle}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D14]/80 via-transparent to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-50"
                    />
                    <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0D14]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5 text-[#56D6FF]" />
                      <span>Inspect Project</span>
                    </span>
                  </button>

                  {/* Screenshot Thumbnail Strip for multi-screenshot projects */}
                  {screenshots && screenshots.length > 1 && (
                    <div
                      role="group"
                      aria-label={`${project.title} screenshots`}
                      className="grid grid-cols-4 gap-2 border-b border-white/[0.07] bg-[#0B0D14]/90 p-2.5"
                    >
                      {screenshots.map((shot, shotIdx) => {
                        const isSelected = shotIdx === activeIndex;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() =>
                              setCardPreviewIndex((prev) => ({
                                ...prev,
                                [project.id]: shotIdx,
                              }))
                            }
                            aria-label={`View screenshot ${shotIdx + 1}: ${shot.caption ?? shot.alt}`}
                            aria-pressed={isSelected}
                            className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition-all ${
                              isSelected
                                ? 'border-[#A78BFA] ring-1 ring-[#A78BFA]/60'
                                : 'border-white/10 opacity-70 hover:border-white/25 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={shot.src}
                              alt={shot.alt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Project Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-medium text-[#56D6FF]">
                          {project.category}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span>{project.subtitle}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      {/* Unboxed Typographic Tech Stack (Zero-Pill Discipline) */}
                      <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.06] pt-4 text-xs text-slate-400">
                        <Code2 className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />
                        {project.technologies.map((tech, techIdx) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2.5"
                          >
                            <span className="font-mono text-slate-200">
                              {tech}
                            </span>
                            {techIdx < project.technologies.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-slate-600"
                              >
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project, activeIndex)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#A78BFA]/40 bg-[#A78BFA]/10 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#A78BFA] hover:bg-[#A78BFA]/20"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#A78BFA]" />
                        <span>View Project</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-white"
                        >
                          <FaGithub className="h-3.5 w-3.5" />
                          <span>GitHub Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#56D6FF]/35 bg-[#56D6FF]/10 px-4 py-2 text-xs font-medium text-[#56D6FF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#56D6FF]/20"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </SectionReveal>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 12 }
              }
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141824] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B0D14]/90 text-slate-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              {(() => {
                const modalScreenshots = selectedProject.screenshots;
                const activeModalShot =
                  modalScreenshots && modalScreenshots[modalScreenshotIndex]
                    ? modalScreenshots[modalScreenshotIndex]
                    : null;
                const modalSrc =
                  activeModalShot?.src ?? selectedProject.previewImage;
                const modalAlt =
                  activeModalShot?.alt ?? selectedProject.previewAlt;

                return (
                  <>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0D14]">
                      <ProjectPreviewMedia
                        src={modalSrc}
                        alt={modalAlt}
                        title={selectedProject.title}
                        subtitle={selectedProject.subtitle}
                        fit="contain"
                      />

                      {modalScreenshots && modalScreenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setModalScreenshotIndex((prev) =>
                                prev === 0
                                  ? modalScreenshots.length - 1
                                  : prev - 1
                              )
                            }
                            aria-label="Previous screenshot"
                            className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B0D14]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setModalScreenshotIndex((prev) =>
                                prev === modalScreenshots.length - 1
                                  ? 0
                                  : prev + 1
                              )
                            }
                            aria-label="Next screenshot"
                            className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B0D14]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                          {activeModalShot?.caption && (
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-8 pb-3">
                              <p className="text-xs font-medium text-slate-200">
                                {activeModalShot.caption}
                                <span className="ml-2 font-mono text-slate-400 tabular-nums">
                                  ({modalScreenshotIndex + 1}/
                                  {modalScreenshots.length})
                                </span>
                              </p>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {modalScreenshots && modalScreenshots.length > 1 && (
                      <div className="grid grid-cols-4 gap-2.5 border-b border-white/[0.08] bg-[#0B0D14] p-3 sm:px-6">
                        {modalScreenshots.map((shot, idx) => {
                          const isCurrent = idx === modalScreenshotIndex;
                          return (
                            <button
                              key={shot.src}
                              type="button"
                              onClick={() => setModalScreenshotIndex(idx)}
                              aria-label={`Select screenshot ${idx + 1}: ${shot.caption ?? shot.alt}`}
                              aria-pressed={isCurrent}
                              className={`overflow-hidden rounded-lg border transition-all ${
                                isCurrent
                                  ? 'border-[#A78BFA] ring-1 ring-[#A78BFA]/60'
                                  : 'border-white/10 opacity-70 hover:border-white/25 hover:opacity-100'
                              }`}
                            >
                              <div className="aspect-[16/10] w-full bg-[#141824]">
                                <img
                                  src={shot.src}
                                  alt={shot.alt}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                );
              })()}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-[#56D6FF]">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>{selectedProject.subtitle}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {selectedProject.overview}
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="text-xs font-medium text-slate-400">
                    Technologies Used
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-3">
                        <span className="font-mono text-slate-100">{tech}</span>
                        {idx < selectedProject.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#A78BFA] px-4 py-2 text-xs font-semibold text-[#0B0D14] transition-colors hover:bg-[#B89EFF]"
                      >
                        <FaGithub className="h-4 w-4" />
                        <span>View Source on GitHub</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#56D6FF]/40 bg-[#56D6FF]/15 px-4 py-2 text-xs font-semibold text-[#56D6FF] transition-colors hover:bg-[#56D6FF]/25"
                      >
                        <span>Open Live Application</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {!selectedProject.githubUrl && !selectedProject.liveUrl && (
                      <p className="text-xs text-slate-400">
                        Repository and deployment links can be configured in{' '}
                        <code className="font-mono text-slate-300">
                          portfolioData.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="min-h-[42px] rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
