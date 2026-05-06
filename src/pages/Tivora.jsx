import React from 'react';
import { Link } from 'react-router-dom';
import { 
  History, Package, Receipt, Users, 
  ShieldAlert, ClipboardCheck, BarChart3, 
  ArrowLeft, LayoutDashboard 
} from 'lucide-react';

import tivora2 from '../assets/tivora2.png'; 
import tivoraHero from '../assets/tivora.png';

const Tivora = () => {
  const contactEmail = "kevin.d.claveria@gmail.com";
  const mailSubject = encodeURIComponent("Tivora Demo Request");
  const mailBody = encodeURIComponent("Hello Kevin,\n\nI would like to request a demo for the Tivora Business OS. Please let me know when you are available.");

  const modules = [
    { name: "Inventory Management", icon: <Package />, desc: "Real-time stock tracking across multiple locations." },
    { name: "Financial Suite", icon: <Receipt />, desc: "Invoicing, expense tracking, and automated reporting." },
    { name: "Activity Logs & Audit", icon: <History />, desc: "Comprehensive tracking of system changes and user actions." },
    { name: "User Management (RBAC)", icon: <Users />, desc: "Secure login with Role-Based Access Control." },
    { name: "Claims & Support", icon: <ShieldAlert />, desc: "Internal ticketing and claim processing workflow." },
    { name: "Purchase Orders", icon: <ClipboardCheck />, desc: "Streamlined procurement and vendor management." },
    { name: "Analytics Dashboard", icon: <BarChart3 />, desc: "Visual data insights for informed decision making." },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Back Nav */}
      {/* <nav className="p-6">
        <Link to="/" className="inline-flex items-center text-emerald-500 hover:text-emerald-400 transition font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </nav> */}

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-16">
          {/* <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase">Solution 03</span> */}
          <h1 className="text-5xl font-bold text-white mt-2 mb-6">Tivora<span className="text-emerald-500">.</span></h1>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            The ultimate Business Operating System. A modular ecosystem designed to centralize 
            every aspect of your company—from employee permissions to complex inventory logistics.
          </p>
        </div>

        {/* Hero Image Section */}
        <div className="relative mb-24 mt-12 group">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative rounded-3xl border border-white/5 bg-slate-900/50 p-2 backdrop-blur-sm shadow-2xl">
            <div className="relative rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 aspect-[16/9]">
              <div className="absolute top-0 inset-x-0 h-10 bg-slate-900/80 border-b border-slate-800 flex items-center px-4 justify-between z-10">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                </div>
                <div className="px-3 py-1 bg-slate-950 rounded-md text-[10px] font-mono text-slate-500">
                  tivora.app/dashboard/analytics
                </div>
                <div className="w-12" />
              </div>
              <img 
                src={tivoraHero} 
                alt="Tivora System Overview" 
                className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-700 pt-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {modules.map((m, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 group">
              <div className="text-emerald-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                {React.cloneElement(m.icon, { size: 32 })}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{m.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Visual Callout */}
        <div className="bg-gradient-to-br from-emerald-950/30 to-slate-900/50 rounded-3xl p-8 md:p-12 border border-emerald-500/10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Centralized Command.</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Stop jumping between 10 different apps. Tivora consolidates your data into a single, 
                secure source of truth with audit logs for every action.
              </p>
<a 
  href="mailto:kevin.d.claveria@gmail.com"
  className="inline-block bg-emerald-500 text-slate-950 font-bold px-8 py-4 rounded-xl hover:bg-emerald-400 transition-all transform active:scale-95 text-center"
>
  Request Demo
</a>


            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
                <div className="bg-slate-800/50 border-b border-slate-700 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="mx-auto bg-slate-950/50 rounded-md px-3 py-1 text-[10px] text-slate-500 font-mono tracking-tight">
                    tivora.omniweb.tech/dashboard
                  </div>
                </div>
                <div className="aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                  <img 
                    src={tivora2} 
                    alt="Tivora System Preview" 
                    className="w-full h-full object-cover object-top"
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

export default Tivora;
