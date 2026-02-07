
import React from 'react';
import { Product, BlogPost } from './types';

export const CORE_PRODUCTS: Product[] = [
  {
    id: 'ai-hiring',
    title: 'AI Hiring Solution',
    description: 'Smart candidate screening and resume parsing using deep learning models.',
    image: 'https://picsum.photos/seed/hiring/800/600',
    features: ['Auto Resume Screening', 'Interview Insights', 'Predictive Hiring', 'Talent Mapping'],
    type: 'ready-made',
    category: 'HR Tech'
  },
  {
    id: 'ielts-mock',
    title: 'IELTS Mock Test Platform',
    description: 'Real-time exam simulation with instant AI-driven band score feedback.',
    image: 'https://picsum.photos/seed/ielts/800/600',
    features: ['Speech Analysis', 'Automated Scoring', 'Detailed Reports', 'Institute Portal'],
    type: 'ready-made',
    category: 'EdTech'
  },
  {
    id: 'multivendor-ecommerce',
    title: 'Multivendor eCommerce',
    description: 'Scalable marketplace with specialized vendor dashboards and delivery integration.',
    image: 'https://picsum.photos/seed/shop/800/600',
    features: ['Vendor Dashboards', 'Commision Engine', 'Advanced SEO', 'Multi-payment support'],
    type: 'ready-made',
    category: 'Retail'
  },
  {
    id: 'multivendor-discount',
    title: 'Discount Aggregate Platform',
    description: 'Unified platform for managing and discovering deals across multiple vendors.',
    image: 'https://picsum.photos/seed/discount/800/600',
    features: ['Deal Lifecycle Mgmt', 'Smart Filters', 'Push Notifications', 'Real-time Analytics'],
    type: 'ready-made',
    category: 'Retail'
  }
];

export const CUSTOM_SERVICES = [
  { id: 'custom-ai', title: 'Custom AI Software Development', icon: '🧠' },
  { id: 'web-dev', title: 'Web Application Development', icon: '🌐' },
  { id: 'mobile-dev', title: 'Mobile App Development', icon: '📱' },
  { id: 'automation', title: 'AI Automation Systems', icon: '⚡' },
  { id: 'analytics', title: 'Data Analytics & Dashboards', icon: '📊' },
  { id: 'enterprise', title: 'Enterprise LMS / ERP Customization', icon: '🏢' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top AI Trends Reshaping 2024',
    excerpt: 'Explore how generative AI is transforming software engineering workflows.',
    date: 'Oct 15, 2023',
    category: 'AI Trends',
    image: 'https://picsum.photos/seed/blog1/600/400'
  },
  {
    id: '2',
    title: 'HR Tech: The Future of Recruitment',
    excerpt: 'Why manual resume screening is a thing of the past with Nexora AI Hiring.',
    date: 'Nov 2, 2023',
    category: 'Innovation',
    image: 'https://picsum.photos/seed/blog2/600/400'
  },
  {
    id: '3',
    title: 'Scaling EdTech in 2024',
    excerpt: 'How AI-driven IELTS preparation tools are improving student success rates.',
    date: 'Dec 10, 2023',
    category: 'EdTech',
    image: 'https://picsum.photos/seed/blog3/600/400'
  }
];
