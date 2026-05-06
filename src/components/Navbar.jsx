import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Brand */}
        <Link 
          to="/" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl font-bold tracking-tighter italic"
        >
          <span className="text-white">OMNIWEB</span>
          <span className="text-blue-500">.TECH</span>
        </Link>


        
        {/* Nav Links */}
        <div className="hidden md:flex gap-10 text-xs font-black text-gray-500 uppercase tracking-[0.2em]">
          <a href="/#solutions" className="hover:text-white transition-colors">
            Solutions
          </a>
          <a href="/#case-study" className="hover:text-white transition-colors">
            Case Study
          </a>
        </div>

        {/* Action Button */}
        {/* Option: Rounded-full to match your earlier Home nav exactly */}
        <a 
          href="mailto:kevin.d.claveria@gmail.com"
          className="bg-white text-black px-6 py-2.5 rounded-full font-bold hover:bg-gray-200 transition-all text-sm transform active:scale-95"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
