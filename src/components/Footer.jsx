import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 border-t border-white/5 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="inline-block text-white font-bold text-xl tracking-tight hover:opacity-80 transition-opacity">
              OmniWeb<span className="text-blue-500">.</span>
            </Link>
            <p className="text-gray-500 leading-relaxed max-w-xs">
              Engineering high-performance custom web applications and 
              integrated digital ecosystems for modern businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase text-[10px] tracking-[0.2em]">Solutions</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/qualiply" className="text-gray-500 hover:text-blue-500 transition-colors w-fit">Qualiply ATS</Link>
              <Link to="/bespoke" className="text-gray-500 hover:text-purple-500 transition-colors w-fit">Bespoke Web Solutions</Link>
              <Link to="/tivora" className="text-gray-500 hover:text-emerald-500 transition-colors w-fit">Tivora OS</Link>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase text-[10px] tracking-[0.2em]">Inquiries</h4>
            <a 
              href="mailto:kevin.d.claveria@gmail.com" 
              className="text-gray-500 hover:text-white transition-colors break-all w-fit"
            >
              kevin.d.claveria@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © {currentYear} OmniWeb LLC. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-medium">
  <Link to="/privacy" className="text-gray-600 hover:text-white transition">Privacy Policy</Link>
  <Link to="/terms" className="text-gray-600 hover:text-white transition">Terms of Service</Link>
</div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
