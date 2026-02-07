
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Let's Build the Future</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to take your business to the next level? Our experts are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="glass p-10 rounded-[2rem] border-white/5">
              <h3 className="text-3xl font-bold text-white mb-8">Get In Touch</h3>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center shrink-0 border border-blue-600/20">
                    <Mail className="text-blue-500 w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Email Support</h4>
                    <p className="text-gray-400">info@nexora.ai</p>
                    <p className="text-gray-500 text-sm">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center shrink-0 border border-blue-600/20">
                    <Phone className="text-blue-500 w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Phone Line</h4>
                    <p className="text-gray-400">+1 (555) 987-6543</p>
                    <p className="text-gray-500 text-sm">Mon-Fri: 9 AM - 6 PM PST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center shrink-0 border border-blue-600/20">
                    <MapPin className="text-blue-500 w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Office HQ</h4>
                    <p className="text-gray-400">Nexora Towers, 42nd Avenue</p>
                    <p className="text-gray-400">Silicon Valley, CA 94043</p>
                  </div>
                </div>
              </div>
            </div>

            <a 
              href="https://wa.me/1234567890" 
              className="flex items-center justify-center space-x-3 bg-green-500/10 border border-green-500/20 text-green-500 p-8 rounded-[2rem] hover:bg-green-500/20 transition-all font-bold text-xl"
            >
              <MessageCircle className="w-8 h-8" />
              <span>Connect via WhatsApp</span>
            </a>
          </div>

          {/* Contact Form */}
          <div className="glass p-10 rounded-[2rem] border-white/5 relative overflow-hidden">
            <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 mb-2 font-medium">Full Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 font-medium">Email Address</label>
                  <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Subject</label>
                <input required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Your Message</label>
                <textarea required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none"></textarea>
              </div>
              <button className={`w-full py-5 rounded-xl font-bold text-xl flex items-center justify-center space-x-3 transition-all ${sent ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/30'}`}>
                {sent ? (
                  <><span>Message Sent!</span><CheckCircle /></>
                ) : (
                  <><span>Send Message</span><Send className="w-5 h-5" /></>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 glass h-[450px] rounded-[3rem] overflow-hidden border border-white/10 relative">
          <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-bounce" />
              <p className="text-gray-400 text-lg">Interactive Google Map Placeholder</p>
              <p className="text-gray-600">Silicon Valley, CA 94043</p>
            </div>
          </div>
          {/* Real iframe could go here */}
          <div className="absolute top-8 left-8 glass px-6 py-4 rounded-xl border-blue-500/20 max-w-xs">
            <h4 className="text-white font-bold mb-2">Nexora HQ</h4>
            <p className="text-gray-400 text-sm">42nd Innovation Drive, Suite 100-B, California</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const CheckCircle = () => (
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
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);
