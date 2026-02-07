
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Insights & Intelligence</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Deep dives into AI trends, digital transformation, and the future of work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group glass rounded-3xl overflow-hidden hover:translate-y-[-8px] transition-all duration-500">
              <div className="h-56 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-duration-700" />
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="flex items-center text-xs text-blue-500 font-bold uppercase tracking-widest">
                    <Tag className="w-3 h-3 mr-1" /> {post.category}
                  </span>
                  <span className="flex items-center text-xs text-gray-500 uppercase tracking-widest">
                    <Calendar className="w-3 h-3 mr-1" /> {post.date}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
                <button className="flex items-center text-white font-bold hover:text-blue-500 transition-colors">
                  Read Article <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-24 p-12 glass rounded-[3rem] text-center border-blue-500/20">
          <h2 className="text-3xl font-bold text-white mb-4">Stay updated with Nexora AI</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Get monthly insights on automation and AI integration delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
             <input type="email" placeholder="Your email address" className="flex-grow bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-white" />
             <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}
