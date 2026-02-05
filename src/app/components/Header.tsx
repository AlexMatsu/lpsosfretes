import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <span className={`text-xl font-bold transition-colors ${
              scrolled ? 'text-[#5865F2]' : 'text-white'
            }`}>
              SOS FRETES
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#como-funciona" className={`transition-colors ${
              scrolled ? 'text-gray-600 hover:text-[#5865F2]' : 'text-white/90 hover:text-white'
            }`}>
              Como Funciona
            </a>
            <a href="#servicos" className={`transition-colors ${
              scrolled ? 'text-gray-600 hover:text-[#5865F2]' : 'text-white/90 hover:text-white'
            }`}>
              Serviços
            </a>
            <a href="#beneficios" className={`transition-colors ${
              scrolled ? 'text-gray-600 hover:text-[#5865F2]' : 'text-white/90 hover:text-white'
            }`}>
              Benefícios
            </a>
            <a href="#contato" className={`transition-colors ${
              scrolled ? 'text-gray-600 hover:text-[#5865F2]' : 'text-white/90 hover:text-white'
            }`}>
              Contato
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className={`transition-colors ${
              scrolled ? 'text-[#5865F2] hover:text-[#4752C4]' : 'text-white hover:text-white/80'
            }`}>
              Entrar
            </button>
            <button className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              scrolled 
                ? 'bg-[#5865F2] text-white hover:bg-[#4752C4]' 
                : 'bg-white text-[#5865F2] hover:bg-gray-100'
            }`}>
              Criar Conta
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${scrolled ? 'text-gray-600' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100 bg-white">
            <div className="flex flex-col gap-4">
              <a
                href="#como-funciona"
                className="text-gray-600 hover:text-[#5865F2] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Como Funciona
              </a>
              <a
                href="#servicos"
                className="text-gray-600 hover:text-[#5865F2] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Serviços
              </a>
              <a
                href="#beneficios"
                className="text-gray-600 hover:text-[#5865F2] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Benefícios
              </a>
              <a
                href="#contato"
                className="text-gray-600 hover:text-[#5865F2] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Contato
              </a>
              <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
                <button className="text-[#5865F2] py-2 text-left">Entrar</button>
                <button className="bg-[#5865F2] text-white px-6 py-2.5 rounded-lg hover:bg-[#4752C4] transition-colors">
                  Criar Conta
                </button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}