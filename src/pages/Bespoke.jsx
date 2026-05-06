import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code2, Database, Zap, ShieldCheck, Mail, Smartphone, Globe } from 'lucide-react';

const Bespoke = () => {
  const capabilities = [
    { title: "Vite-Powered Performance", desc: "Ultra-fast, modern SPAs using Vite for near-instant load times and smooth interactions.", icon: <Zap /> },
    { title: "Firebase Integration", desc: "Real-time data, secure authentication, and scalable cloud hosting powered by Google Firebase.", icon: <Database /> },
    { title: "Automated Workflows", desc: "Bespoke email notification systems and form processing tailored to your operations.", icon: <Mail /> },
    { title: "Cross-Platform UI", desc: "Highly responsive designs that feel native on every device, from mobile to desktop.", icon: <Smartphone /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* <nav className="p-6">
        <Link to="/" className="inline-flex items-center text-purple-500 hover:text-purple-400 transition font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to OmniWeb
        </Link>
      </nav> */}

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-20">
          {/* <span className="text-purple-500 font-mono text-sm tracking-widest uppercase">Solution 02</span> */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mt-2 mb-6">Bespoke Web<span className="text-purple-500">.</span></h1>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            Custom-engineered digital infrastructure designed specifically for your unique business workflows—built with the speed of <strong>Vite</strong> and the reliability of <strong>Firebase</strong>.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-32">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 flex gap-6 items-start">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-500">
                {React.cloneElement(cap.icon, { size: 24 })}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{cap.title}</h3>
                <p className="text-slate-400 leading-relaxed">{cap.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Philosophy Section */}
        <div className="grid md:grid-cols-5 gap-6 mb-32">
          {/* Tech Narrative - Spans 3 columns */}
          <div className="md:col-span-3 p-10 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-md relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-6">Lean. Scalable. Fast.</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-0">
                We leverage <strong>Firebase's NoSQL Firestore</strong> for real-time scalability and <strong>Cloud Functions</strong> to handle complex backend tasks like automated candidate emails.
              </p>
            </div>
            {/* Subtle Background Icon */}
            {/* <Code2 className="absolute -bottom-6 -right-6 w-48 h-48 text-purple-500/5 -rotate-12" /> */}
          </div>

          {/* Tech Stack Pills - Spans 2 columns */}
          <div className="md:col-span-2 p-10 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-md flex flex-col justify-center gap-4">
            <h4 className="text-purple-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-2">Core Infrastructure</h4>
            <div className="flex flex-wrap gap-3">
              {[
                "React + Vite", 
                "Firebase Auth", 
                "Cloud Firestore", 
                "Tailwind CSS", 
                "Cloud Functions",
                "Framer Motion"
              ].map((tech) => (
                <div key={tech} className="px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-xs font-mono text-slate-300 hover:border-purple-500/30 transition-colors">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>


      </main>
    </div>
  );
};

export default Bespoke;
