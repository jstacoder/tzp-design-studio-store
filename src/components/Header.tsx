import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onContactClick: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Globe className="w-8 h-8 text-emerald-500" />
            <span className="text-xl font-bold text-slate-900">TZP Design Studio</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('packages')}
              className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Process
            </button>
            <button
              onClick={onContactClick}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Get Quote
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('packages')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors text-left"
              >
                Packages
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors text-left"
              >
                Process
              </button>
              <button
                onClick={onContactClick}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition-colors text-left"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
