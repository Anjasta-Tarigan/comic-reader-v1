// types/index.ts

export interface ComicSource {
  id: string;
  name: string;
  url: string;
  description: string;
}

export interface Comic {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  description: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  number: number;
  date: string;
  pages: string[];
}

export interface ReadingSettings {
  readingMode: 'vertical' | 'horizontal';
  theme: 'light' | 'dark';
  fontSize: number;
  showPageNumbers: boolean;
}