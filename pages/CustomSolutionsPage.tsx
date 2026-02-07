
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, Smartphone, Terminal, LineChart, 
  Settings, Database, CheckCircle, ArrowRight
} from 'lucide-react';
import { CUSTOM_SERVICES } from '../constants';

export default function CustomSolutionsPage() {
  const stack = [
    { cat: 'AI / Machine Learning', techs: ['TensorFlow', 'PyTorch', 'Gemini AI', 'OpenCV'] },
    { cat: 'Backend Engineering', techs: ['Python (FastAPI)', 'Node.js', 'Go', 'NestJS'] },
    { cat: 'Frontend & Mobile', techs: ['React', 'Next.js', 'Tailwind', 'Flutter'] },
    { cat: 'Cloud & Infrastructure', techs: ['AWS', 'Azure', 'Docker', 'Kubernetes'] },
    { cat: 'Data & Security', techs: ['PostgreSQL', 'Redis', 'MongoDB', 'OAuth 2.0'] }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Customized AI Solutions</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Unique problems require bespoke engineering. Our team of world-class 
            developers and AI researchers can build exactly what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {CUSTOM_SERVICES.map((service) => (
            <div key={service.id} className="glass p-10 rounded-[2rem] hover:border-blue-500/30 transition-all">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Scalable, modular, and performant systems designed for modern enterprise requirements.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" /> End-to-end Development
                </li>
                <li className="flex items-center text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" /> API Integration Support
                </li>
              </ul>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="bg-white/5 rounded-[3rem] p-12 mb-32 border border-white/5">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {stack.map((item) => (
              <div key={item.cat}>
                <h4 className="text-blue-500 font-bold mb-6 text-sm uppercase tracking-widest">{item.cat}</h4>
                <ul className="space-y-4">
                  {item.techs.map(t => (
                    <li key={t} className="text-white font-medium flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="glass p-16 rounded-[3rem] text-center border-blue-500/20 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full filter blur-[80px]"></div>
           <h2 className="text-4xl font-bold text-white mb-6">Have a specific idea in mind?</h2>
           <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
             Let's discuss how we can bring your vision to life with Nexora's engineering expertise.
           </p>
           <Link to="/contact" className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all">
             <span>Get a Free Consultation</span>
             <ArrowRight className="w-6 h-6" />
           </Link>
        </div>
      </div>
    </div>
  );
}
