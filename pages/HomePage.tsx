
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, Cloud, Layers, Shield, 
  ChevronRight, CheckCircle, GraduationCap, Briefcase, 
  Building2, Store, Rocket, Landmark 
} from 'lucide-react';
import { CORE_PRODUCTS } from '../constants';

const industries = [
  { name: 'Education & Training', icon: GraduationCap },
  { name: 'HR & Recruitment', icon: Briefcase },
  { name: 'Corporate Enterprises', icon: Building2 },
  { name: 'SMEs', icon: Store },
  { name: 'Startups', icon: Rocket },
  { name: 'Government', icon: Landmark }
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-tech">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        <div className="absolute top-40 -left-40 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span className="text-blue-400 text-sm font-semibold tracking-wide uppercase">Next-Gen AI Platform</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Powering Businesses with <br />
              <span className="text-gradient">Next-Generation AI</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl">
              AI-based software solutions for recruitment, education, automation, 
              business intelligence & digital transformation. We bridge the gap 
              between complex data and actionable intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/solutions/ready-made" className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-blue-600/20">
                <span>Explore Solutions</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/request-demo" className="flex items-center justify-center space-x-2 glass text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all border border-white/10">
                <span>Request Demo</span>
              </Link>
              <Link to="/contact" className="flex items-center justify-center space-x-2 text-gray-400 hover:text-white px-4 py-4 transition-all">
                <span>Talk to Our Experts</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 relative bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'AI-Based Solutions', desc: 'Predictive models for modern workflows.', icon: Sparkles, color: 'text-blue-500' },
              { title: 'Cloud-Ready Systems', desc: 'Deploy anywhere with elastic scaling.', icon: Cloud, color: 'text-cyan-500' },
              { title: 'Scalable Architecture', desc: 'Built for enterprise growth.', icon: Layers, color: 'text-purple-500' },
              { title: 'Secure & Compliant', desc: 'Enterprise-grade data protection.', icon: Shield, color: 'text-emerald-500' }
            ].map((item, idx) => (
              <div key={idx} className="glass p-8 rounded-3xl hover:border-blue-500/30 transition-all group">
                <item.icon className={`w-12 h-12 ${item.color} mb-6 transform group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Products Preview */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core Products</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Explore our range of ready-to-deploy platforms powered by the Nexora AI engine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CORE_PRODUCTS.map((product) => (
              <div key={product.id} className="glass group rounded-3xl overflow-hidden flex flex-col md:flex-row transition-all hover:translate-y-[-4px]">
                <div className="md:w-1/2 overflow-hidden h-64 md:h-auto">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-duration-700" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-blue-500 text-xs font-bold uppercase tracking-wider mb-2 block">{product.category}</span>
                    <h3 className="text-2xl font-bold text-white mb-4">{product.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                      {product.description}
                    </p>
                    <ul className="space-y-2 mb-8">
                      {product.features.map(f => (
                        <li key={f} className="text-gray-300 text-sm flex items-center">
                          <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to={`/solutions/${product.id}`} className="inline-flex items-center text-blue-400 font-bold hover:text-blue-300 transition-colors">
                    View Details <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <Link to="/solutions/ready-made" className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
               <span>View All Solutions</span>
               <ArrowRight className="w-5 h-5" />
             </Link>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Industries We Serve</h2>
            <p className="text-gray-400">Tailored AI solutions for every vertical.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((ind) => (
              <div key={ind.name} className="glass p-6 rounded-2xl text-center group hover:bg-blue-600/10 transition-all cursor-default">
                <ind.icon className="w-10 h-10 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-all" />
                <p className="text-gray-300 font-medium text-sm">{ind.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Nexora */}
      <section className="py-24 bg-blue-600/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Why Nexora?</h2>
            <div className="space-y-6">
              {[
                { title: 'AI-first mindset', desc: 'Intelligence is baked into the foundation of everything we build.' },
                { title: 'Ready-made + Customized', desc: 'Get to market fast with our platforms or build from scratch.' },
                { title: 'Scalable architecture', desc: 'Designed to handle millions of transactions without sweat.' },
                { title: 'Data security', desc: 'Bank-grade encryption and strict privacy protocols.' },
                { title: 'Long-term support', desc: 'Dedicated success managers for your enterprise journey.' }
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="mt-1 bg-blue-500 rounded-full p-1"><CheckCircle className="w-5 h-5 text-white" /></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{benefit.title}</h4>
                    <p className="text-gray-400">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="aspect-square glass rounded-[40px] flex items-center justify-center p-12">
               <img 
                src="https://picsum.photos/seed/tech/800/800" 
                alt="Technology Visualization" 
                className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
               />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border-blue-500/50">
               <div className="text-4xl font-bold text-white mb-1">99.9%</div>
               <div className="text-blue-500 text-sm font-bold tracking-widest uppercase">Uptime Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">Ready to Transform Your <span className="text-blue-500 underline decoration-blue-500/30">Business Identity</span>?</h2>
          <p className="text-xl text-gray-400 mb-12">Join 100+ enterprises leveraging Nexora AI for high-performance automation.</p>
          <Link to="/contact" className="inline-flex items-center space-x-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-blue-500/40 transition-all">
            <span>Get a Free Consultation</span>
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
