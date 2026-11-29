// Shared (server + client) program metadata.

export type Program = {
  slug: string;
  title: string;
  description: string;
  href: string;
  features: string[];
};

export type Category = 'ortaokul' | 'lise' | 'destek';

export const CATEGORY: Record<string, Category> = {
  'ilkokul-grubu': 'ortaokul',
  '5-sinif': 'ortaokul',
  '6-sinif': 'ortaokul',
  '7-sinif': 'ortaokul',
  '8-sinif': 'ortaokul',
  '8-sinif-vip': 'ortaokul',
  '9-sinif': 'lise',
  '10-sinif': 'lise',
  '11-sinif': 'lise',
  '12-sinif': 'lise',
  mezun: 'lise',
  'ozel-ders': 'destek',
  'deneme-kulubu': 'destek',
};
