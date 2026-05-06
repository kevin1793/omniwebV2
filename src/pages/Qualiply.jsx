import React from 'react';
import { Users, Mail, ClipboardList, Zap, ArrowLeft, CheckCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import mobile from '../assets/qualiply-mobile.jpeg';
import desktop from '../assets/qualiply2.png';

const Qualiply = () => {
  const steps = [
    { title: "Post", desc: "Admins create job listings with specific requirements in seconds.", icon: <ClipboardList /> },
    { title: "Apply", desc: "Candidates submit resumes through a clean, mobile-optimized form.", icon: <Zap /> },
    { title: "Manage", desc: "Track progress, move candidates through stages, and hire.", icon: <Users /> },
    { title: "Notify", desc: "Automated email alerts keep the hiring team in the loop.", icon: <Mail /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      {/* <nav className="p-6">
        <Link to="/" className="flex items-center text-slate-400 hover:text-blue-500 transition-colors">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to OmniWeb
        </Link>
      </nav> */}
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-6 tracking-tight">Qualiply<span className="text-blue-500">.</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The lightweight ATS that lives on your existing domain. 
            No third-party portals.Just a seamless hiring workflow at<br/><span className="text-white font-mono bg-slate-900 px-2 py-1 rounded">://yourwebsite.com/qualiply</span>.
          </p>
        </div>

        {/* NEW: Primary Screenshot / Hero Image */}
        <div className="mb-24 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
               <div className="flex gap-1.5">
                 <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                 <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                 <div className="w-3 h-3 rounded-full bg-slate-700"></div>
               </div>
               <div className="bg-slate-950 text-[10px] text-slate-500 px-3 py-1 rounded-md ml-4">://yourwebsite.com/qualiply</div>
            </div>
            {/* REPLACE WITH YOUR IMAGE */}
            <div className="aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
              <img 
                src={desktop} 
                alt="Main Dashboard Screenshot" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Feature Flow */}
        <div className="grid md:grid-cols-4 gap-8 mb-32">
          {steps.map((step, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 border border-slate-800 group-hover:border-blue-500 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Case Study & Mobile Proof */}
        <div className="bg-blue-600/5 border border-blue-500/20 rounded-[2rem] p-8 md:p-16 overflow-hidden relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-white mb-6">Built for Reliability.</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Currently powering the recruitment efforts for{" "}
                <a 
                  href="https://restorativecarehhs.com/careers"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white font-bold underline decoration-blue-500 underline-offset-4 hover:text-blue-400 transition-colors inline-flex items-center gap-1"
                >
                  Restorative Care HHS <ExternalLink size={14} />
                </a>, 
                Qualiply has transformed how healthcare agencies handle skilled nursing applications.
              </p>
              <ul className="space-y-4">
                {['Direct Domain Integration', 'Real-time Email Alerts', 'Mobile-First Application UI'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="text-blue-500 w-5 h-5" />
                    <span className="text-slate-200 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* NEW: Secondary Screenshot (e.g., Mobile view) */}
            <div className="relative flex justify-center">
              <div className="w-64 h-[500px] bg-slate-900 border-8 border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 w-full h-6 bg-slate-800 flex justify-center items-end pb-1">
                  <div className="w-16 h-1 bg-slate-700 rounded-full"></div>
                </div>
                {/* REPLACE WITH MOBILE SCREENSHOT */}
                <div className="w-full h-full bg-slate-800 flex items-center justify-center overflow-hidden">
                  <img 
                    src={mobile} 
                    alt="Mobile Application Form Preview" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Qualiply;
