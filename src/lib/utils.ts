import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Company {
  id: string;
  name: string;
  website: string;
  description: string;
  sector: string;
  stage: string;
  founded: string;
  location: string;
  signals: { type: string; text: string; date: string }[];
}

export interface Enrichment {
  summary: string;
  whatTheyDo: string[];
  keywords: string[];
  derivedSignals: string[];
  sources: { url: string; timestamp: string }[];
}

export interface UserList {
  id: string;
  name: string;
  companyIds: string[];
  createdAt: string;
  tags: string[];
}

export interface SavedSearch {
  id: string;
  query: string;
  filters: any;
  createdAt: string;
  resultCount: number;
}
