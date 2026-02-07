
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, Lightbulb, Workflow, 
  BarChart3, Users, Monitor, ShieldCheck 
} from 'lucide-react';
import { CORE_PRODUCTS } from '../constants';

const solutionSpecifics: Record<string, any> = {
  'ai-hiring': {
    problem: 'Traditional recruitment processes are slow, biased, and labor-intensive, often missing top talent hidden in thousands of applications.',
    keyFeatures: [
      { title: 'Neural Resume Parsing', description: 'Extract skills and experience with 99.2% accuracy using LLM-based parsing.' },
      { title: 'Predictive Success Score', description: 'Rank candidates based on potential performance markers tailored to your role.' },
      { title: 'AI Video Interviewing', description: 'Analyze sentiment, keywords, and confidence levels in automated screenings.' }
    ],
    benefits: ['Reduce Time-to-Hire by 70%', 'Remove Implicit Hiring Bias', 'Lower Recruitment Cost per Hire', 'Improved Quality of Candidates'],
    workflow: ['Candidate Application', 'Auto-Screening & Ranking', 'Skill Assessment', 'Shortlist Generation', 'Final Hiring Decision']
  },
  'ielts-mock': {
    problem: 'Students often fail to identify their weaknesses without a real-time exam simulation and feedback loop from expert examiners.',
    keyFeatures: [
      { title: 'Speech Phonetic Analysis', description: 'Real-time detection of pronunciation and fluency using deep learning speech models.' },
      { title: 'Adaptive Questioning', description: 'Questions get harder or easier based on the student\'s performance to pinpoint band level.' },
      { title: 'Institute Portal', description: 'Manage thousands of students, schedule tests, and export progress analytics.' }
    ],
    benefits: ['Instant Score Reporting', '24/7 Availability', 'Reduced Operational Costs', 'Standardized Assessment'],
    workflow: ['Student Enrollment', 'Mock Test Execution', 'AI Processing & Scoring', 'Detailed Analytics Report', 'Study Recommendation']
  }
  // Add more as needed or use a generic template for others
};

export default function SolutionDetailPage() {
  const { id } = useParams();
  const product = CORE_PRODUCTS.find(p => p.id === id);
  const details = solutionSpecifics[id || ''] || {
    problem: 'Optimizing manual processes is difficult without a centralized, intelligent data management platform.',
    keyFeatures: product?.features.map(f => ({ title: f, description: `Comprehensive ${f} capability designed for scale.` })) || [],
    benefits: ['Increased Efficiency', 'Scalable Operations', 'Real-time Insights'],
    workflow: ['Setup', 'Data Integration', 'AI Optimization', 'Launch', 'Support']
  };

  if (!product) return <Navigate to="/solutions/ready-made" />;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-gray-500 mb-12">
          <Link to="/solutions/ready-made" className="hover:text-blue-500">Solutions</Link>
          <span>/</span>
          <span className="text-white font-medium">{product.title}</span>
        </div>

        {/* Title & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">{product.title}</h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              {product.description}
            </p>
            <Link to="/request-demo" className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">
              <span>Request Live Demo</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="glass p-4 rounded-[2.5rem] border-white/10 overflow-hidden group">
            <img src={product.image} alt={product.title} className="w-full aspect-video object-cover rounded-[2rem] transform group-hover:scale-105 transition-all duration-1000" />
          </div>
        </div>

        {/* Problem Section */}
        <div className="bg-white/5 p-12 rounded-[3rem] mb-24 border border-white/5">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="text-blue-500 w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">The Problem It Solves</h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-gray-300 text-xl leading-relaxed">
                {details.problem}
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Key AI Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {details.keyFeatures.map((f: any, i: number) => (
              <div key={i} className="glass p-10 rounded-[2rem] hover:bg-white/5 transition-all group">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-all">
                   <ShieldCheck className="text-blue-500 w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{f.title}</h4>
                <p className="text-gray-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow & Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <div className="flex items-center space-x-4 mb-10">
              <Workflow className="text-blue-500 w-8 h-8" />
              <h2 className="text-3xl font-bold text-white">How it Works</h2>
            </div>
            <div className="space-y-8">
              {details.workflow.map((w: string, i: number) => (
                <div key={i} className="flex items-center space-x-6 group">
                  <div className="w-10 h-10 shrink-0 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-all">
                    {i + 1}
                  </div>
                  <div className="text-xl text-gray-300 font-medium">{w}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass p-12 rounded-[3rem]">
            <h2 className="text-3xl font-bold text-white mb-8">Major Benefits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {details.benefits.map((b: string, i: number) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircle className="text-emerald-500 w-6 h-6 shrink-0 mt-1" />
                  <p className="text-lg text-gray-300">{b}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-12 border-t border-white/5 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-white mb-1">98%</div>
                <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">3x</div>
                <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Speed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">-40%</div>
                <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Overhead</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
