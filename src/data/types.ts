export type ProjectCategory = 'ai' | 'dev' | 'infra';

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tag: string;
  techs: string[];
  link: string;
  org: string;
};

export type SkillGroup = {
  title: string;
  items: { name: string; description: string }[];
};

export type AboutHighlight = { title: string; description: string };

export type Education = {
  status: string;
  degree: string;
  org: string;
  description: string;
  tags: string[];
};

export type Experience = {
  role: string;
  period: string;
  company: string;
  description: string;
  bullets: string[];
  tags: string[];
};

export type Certification = {
  status: string;
  title: string;
  issuer: string;
  description: string;
  tags: string[];
};

export type SectionMeta = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
};
