
import React, { useState } from 'react';
import { Calendar, Monitor, UserCheck, ArrowRight, CheckCircle } from 'lucide-react';

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 text-center">
        <div className="max-w-xl mx-auto px-4 py-20 glass rounded-[3rem] border-emerald-500/30">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-6">Demo Request Received!</h1>
          <p className="text-gray-400 text-xl mb-10 leading-relaxed">
            Thank you for your interest in Nexora AI. One of our solution experts 
            will reach out to you within 4 business hours to schedule a session.
          </p>
          <a href="/" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-xl transition-all">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl font-bold text-white mb-8">Schedule a <span className="text-blue-500">Live AI Demo</span></h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Experience the power of Nexora's AI firsthand. We'll show you how our 
              solutions can automate your specific workflows and drive ROI.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                  <Monitor className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Tailored Walkthrough</h4>
                  <p className="text-gray-400">See only what matters to your industry and scale.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                  <UserCheck className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Expert Advice</h4>
                  <p className="text-gray-400">Direct access to our solution architects during the call.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                  <Calendar className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">ROI Analysis</h4>
                  <p className="text-gray-400">A quick breakdown of how much you could save with automation.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-12 rounded-[3rem] border-white/10">
            <h3 className="text-2xl font-bold text-white mb-8">Ready to start?</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 mb-2 text-sm font-bold uppercase tracking-wider">First Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 text-sm font-bold uppercase tracking-wider">Last Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm font-bold uppercase tracking-wider">Business Email</label>
                <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm font-bold uppercase tracking-wider">Company Name</label>
                <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm font-bold uppercase tracking-wider">Interested In</label>
                <select className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:ring-2 focus:ring-blue-600">
                  <option>AI Hiring Solution</option>
                  <option>IELTS Mock Test Platform</option>
                  <option>eCommerce Marketplace</option>
                  <option>Discount Aggregate System</option>
                  <option>Custom AI Development</option>
                </select>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-xl text-xl flex items-center justify-center space-x-3 transition-all shadow-xl shadow-blue-600/30">
                <span>Book My Free Demo</span>
                <ArrowRight className="w-6 h-6" />
              </button>
              <p className="text-gray-500 text-xs text-center mt-4">
                By submitting, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
