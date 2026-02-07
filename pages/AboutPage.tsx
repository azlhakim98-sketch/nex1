
import React from 'react';
// Add Shield to the imports from lucide-react
import { Target, Eye, Gem, Map, Cpu, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">About Nexora AI</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We are a team of passionate engineers, data scientists, and creators dedicated 
            to democratizing artificial intelligence for businesses of all sizes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Company Overview</h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Founded in 2021, Nexora has quickly risen as a trusted technology partner in the AI space. 
              We specialize in vertical-specific AI applications that solve real-world problems 
              in HR, Education, and Commerce.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Our philosophy is simple: technology should be invisible. We build complex, 
              high-performance engines that power intuitive, simple-to-use interfaces.
            </p>
          </div>
          <div className="glass rounded-3xl overflow-hidden aspect-video relative">
            <img src="https://picsum.photos/seed/office/1200/800" alt="Our Team" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-full border border-white/20">
                <Cpu className="w-16 h-16 text-blue-500 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="glass p-10 rounded-3xl border-l-4 border-blue-600">
            <Eye className="w-12 h-12 text-blue-500 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-400 text-lg italic">
              “To become a trusted AI-driven technology partner empowering businesses through intelligent digital solutions.”
            </p>
          </div>
          <div className="glass p-10 rounded-3xl border-l-4 border-purple-600">
            <Target className="w-12 h-12 text-purple-500 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-400 text-lg">
              To build a bridge between cutting-edge AI research and practical enterprise applications, 
              accelerating the world's transition to an automated, intelligent future.
            </p>
          </div>
        </div>

        <div className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Integrity', desc: 'Transparent communication in every line of code.', icon: Shield },
              { title: 'Innovation', desc: 'Constantly pushing the boundaries of what is possible.', icon: Gem },
              { title: 'Excellence', desc: 'Crafting software that sets new industry standards.', icon: Target },
              { title: 'Support', desc: 'We are partners in your long-term success.', icon: Users }
            ].map((v, i) => (
              <div key={i} className="text-center p-8 glass rounded-2xl group hover:border-blue-500/40 transition-all">
                <v.icon className="w-10 h-10 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-all" />
                <h4 className="text-xl font-bold text-white mb-2">{v.title}</h4>
                <p className="text-gray-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Future Roadmap</h2>
          <div className="relative border-l-2 border-white/10 ml-6 md:ml-0 md:border-l-0 md:flex md:justify-between md:before:content-[''] md:before:absolute md:before:top-1/2 md:before:w-full md:before:h-0.5 md:before:bg-white/10">
            {[
              { year: '2024', event: 'Global Expansion & Multi-Language Support' },
              { year: '2025', event: 'Autonomous AI Agent Platform Launch' },
              { year: '2026', event: 'Proprietary LLM (Nexora-1) Release' }
            ].map((step, idx) => (
              <div key={idx} className="relative mb-12 md:mb-0 md:w-1/3 px-12">
                <div className="absolute top-0 left-[-9px] md:left-1/2 md:translate-x-[-50%] md:top-1/2 md:translate-y-[-50%] w-4 h-4 rounded-full bg-blue-600 border-4 border-black z-10"></div>
                <div className="md:pt-12 md:text-center">
                  <span className="text-blue-500 font-bold block mb-2">{step.year}</span>
                  <h4 className="text-white font-bold">{step.event}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Users = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
