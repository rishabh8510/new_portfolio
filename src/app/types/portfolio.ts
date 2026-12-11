export interface ContactItem {
  type: string;
  label: string;
  icon: string;
  link: string;
}

export interface SocialItem {
  platform: string;
  icon: string;
  link: string;
}

export interface ContactBarData {
  contactItems: ContactItem[];
  socialItems: SocialItem[];
}

export interface EducationItem {
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  icon: string;
  rating: number;
}

export interface EducationData {
  education: EducationItem[];
  skills: SkillItem[];
}

export interface SocialLinkItem {
  title: string;
  href: string;
}

export interface ContactInfoItem {
  type: string;
  label: string;
  link: string;
}

export interface ContactLinks {
  socialLinks: SocialLinkItem[];
  contactInfo: ContactInfoItem[];
}

export interface WorkItem {
  image: string;
  title: string;
  client: string;
  slug: string;
  link?: string;
  category?: string;
}
