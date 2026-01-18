
import type React from 'react';

export enum SkillCategory {
  Frontend = 'Frontend Development',
  Shopify = 'Shopify Development',
  Tools = 'Tools & Soft Skills',
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
  category: SkillCategory;
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}
