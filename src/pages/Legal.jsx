import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Legal = ({ title, children }) => (
  <div className="min-h-screen bg-slate-950 text-slate-400 py-20 px-6">
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center text-blue-500 hover:text-blue-400 mb-12 transition">
        <ArrowLeft size={16} className="mr-2" /> Back to OmniWeb
      </Link>
      <h1 className="text-4xl font-bold text-white mb-8">{title}</h1>
      <div className="space-y-6 leading-relaxed border-t border-white/5 pt-8">
        {children}
      </div>
    </div>
  </div>
);

export default Legal;
