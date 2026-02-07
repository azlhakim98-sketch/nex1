
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { CORE_PRODUCTS } from '../constants';

export default function ReadyMadeSolutionsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Ready-Made Solutions</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Battle-tested platforms ready for deployment. Launch your venture or optimize 
            your operations in weeks, not months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CORE_PRODUCTS.map((product) => (
            <div key={product.id} className="glass rounded-[2rem] overflow-hidden flex flex-col h-full border border-white/5 hover:border-blue-500/20 transition-all group">
              <div className="h-64 overflow-hidden">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <span className="text-blue-500 font-bold text-sm uppercase mb-4 tracking-widest">{product.category}</span>
                <h3 className="text-3xl font-bold text-white mb-6">{product.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {product.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {product.features.map(f => (
                    <div key={f} className="flex items-center text-gray-300">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 shrink-0" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex space-x-4">
                  <Link to={`/solutions/${product.id}`} className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all">
                    View Details
                  </Link>
                  <Link to="/request-demo" className="flex-1 text-center glass border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/5 transition-all">
                    Request Demo
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
