import React from 'react';
import { ShieldCheck, Layout, Boxes, ArrowRight, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import hhsImage from '../assets/restorativecare.png'; 
import { Code2 } from 'lucide-react';

const Home = () => {
  const solutions = [
    {
      title: "Qualiply",
      path: "/qualiply",
      tagline: "Lightweight ATS Add-on",
      description: "Transform your site into a hiring powerhouse. A seamless /qualiply extension for job postings and candidate management.",
      features: ["Custom Job Boards", "Candidate Tracking", "Email Notifications"],
      icon: <ShieldCheck className="w-10 h-10 text-blue-500" />,
      color: "border-blue-500/20"
    },
    {
      title: "Bespoke Web Solutions",
      path: "/bespoke", // Updated from "/" to "/bespoke"
      tagline: "Develop & Integrate",
      description: "From custom-built business sites to complex web applications. We engineer high-performance solutions with seamless API and workflow integrations.",
      features: [
        "Custom Web Applications",
        "Third-Party API & ATS Integration",
        "Automated Form & Email Workflows"
      ],
      icon: <Code2 className="w-10 h-10 text-purple-500" />, // Changed to Code2 for a more "dev" feel
      color: "border-purple-500/20"
    },
    {
      title: "Tivora",
      path: "/tivora",
      tagline: "The Business OS",
      description: "The ultimate all-in-one ERP. Modular control over inventory, invoicing, and employees in one secure dashboard.",
      features: ["RBAC Security", "Inventory & Expense Tracking", "Real-time Dashboards"],
      icon: <Boxes className="w-10 h-10 text-emerald-500" />,
      color: "border-emerald-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">
      {/* Hero Section */}
      <header className="max-w-5xl mx-auto text-center pt-24 pb-20 px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
          <Zap size={14} /> Powering Digital Evolution
        </div>
        <h1 className="text-4xl md:text-8xl font-extrabold mb-8 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent tracking-tight leading-[1.1]">
          Web Infrastructure for the Modern Era.
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          OmniWeb delivers high-performance digital tools—from bespoke client interfaces 
          to full-scale enterprise management systems.
        </p>
      </header>

      {/* Solutions Grid */}
<section id="solutions" className="max-w-7xl mx-auto px-6 py-20">
  <div className="grid md:grid-cols-3 gap-8">
    {solutions.map((item, idx) => (
      /* Added 'flex flex-col' here */
      <div key={idx} className={`group p-8 rounded-3xl border ${item.color} bg-slate-900/40 backdrop-blur-md hover:bg-slate-900/60 transition-all duration-500 flex flex-col`}>
        <div className="mb-6 p-3 inline-block rounded-2xl bg-slate-950 border border-white/5 group-hover:scale-110 transition-transform w-fit">
          {item.icon}
        </div>
        <h3 className="text-2xl font-bold mb-1">{item.title}</h3>
        <p className="text-xs font-black text-gray-500 mb-4 uppercase tracking-[0.2em]">{item.tagline}</p>
        <p className="text-gray-400 mb-8 text-sm leading-relaxed">{item.description}</p>
        
        {/* Added 'mb-8' and removed 'mb-10' to give breathing room before the button */}
        <ul className="space-y-3 mb-8">
          {item.features.map((f, i) => (
            <li key={i} className="flex items-center text-xs font-medium text-gray-300">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3" /> {f}
            </li>
          ))}
        </ul>

        {/* Added 'mt-auto' to push the button to the bottom */}
        <Link to={item.path} className="mt-auto flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all font-bold text-sm">
          Explore Solution <ArrowRight size={16} />
        </Link>
      </div>
    ))}
  </div>
</section>


      {/* Client Spotlight: Restorative Care HHS */}
      <section id="case-study" className="max-w-7xl mx-auto px-6 py-32 border-t border-white/5">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Visual: Browser Mockup with HHS Image */}
          <div className="flex-1 w-full relative group">
            <div className="absolute -inset-4 bg-blue-500/10 rounded-[2rem] blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
            <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="bg-slate-800/80 p-4 flex items-center gap-2 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
                <div className="ml-4 flex items-center gap-2 bg-slate-950/50 px-4 py-1 rounded-md border border-white/5 text-[10px] text-gray-500 font-mono">
                  <Globe size={10} /> ://restorativecarehhs.com
                </div>
              </div>
              
              <div className="aspect-[16/10] overflow-hidden bg-slate-950">
                <img 
                  src={hhsImage} 
                  alt="Restorative Care HHS Portal" 
                  className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="inline-block px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              Success Story
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight tracking-tight">
              Scaling Healthcare with <span className="text-blue-500">Embedded Recruiting.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              For <span className="text-white font-semibold">Restorative Care HHS</span>, we engineered a custom digital ecosystem. 
              By developing bespoke <span className="text-white">intake forms</span> and automated <span className="text-white">email notification systems</span>, 
              we bridged the gap between candidate and recruiter. The centerpiece is a deep-level integration with 
              <span className="text-blue-500 font-semibold"> Qualiply ATS</span>, enabling high-volume nursing recruitment 
              directly on their own domain.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-white font-bold text-2xl block mb-1">Qualiply</span>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">ATS Integration</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-blue-500 font-bold text-2xl block mb-1">Custom Website</span>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Forms & Email</p>
              </div>
            </div>

            <a 
              href="https://restorativecarehhs.com/" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all transform active:scale-95"
            >
              Live Project <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;
