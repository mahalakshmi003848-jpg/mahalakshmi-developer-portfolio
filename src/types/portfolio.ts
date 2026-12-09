export type ProjectCategory = 'All' | 'Web Applications' | 'AI & Computer Vision';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileConfig {
  name: string;
  shortBrand: string;
  headline: string;
  professionalTitle: string;
  introduction: string;
  /**
   * Place your profile photo inside /public/images/profile.jpg and set this to '/images/profile.jpg'.
   * Leave empty ('') to render the architectural monogram placeholder until a real photo is provided.
   */
  profileImageUrl: string;
  profileImageAlt: string;
  resumeAssetPath: string;
  resumeFileName: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  cgpa: string;
  location: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  overview: string;
  technologies: string[];
  previewImage: string;
  previewAlt: string;
  screenshots?: ProjectScreenshot[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  summary: string;
  projects: {
    name: string;
    detail: string;
  }[];
}

export interface LeadershipOrganization {
  id: string;
  organization: string;
  role: string;
  badgeText?: string;
  /**
   * Optional configurable organization logo path (e.g. '/images/logos/aifi.png').
   * When null, renders the custom vector emblem for each organization.
   */
  logoUrl: string | null;
  emblemKey: 'aifi' | 'face' | 'under25' | 'fractionz';
  accentColor: 'violet' | 'cyan';
  description: string;
  focusAreas: string[];
  highlight?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  focus: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  metric?: string;
}
