
export interface Feature {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  type: 'ready-made' | 'custom';
  category?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface SolutionPageData {
  title: string;
  problem: string;
  keyFeatures: Feature[];
  benefits: string[];
  workflow: string[];
}
