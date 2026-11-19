import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';

export default function Header() {
  const { settings } = useBikes();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const phoneClean = settings.phone.replace(/[^0-9+]/g, '');
  const brandLines = settings.siteName.trim().split(/\s+/);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-ink border-b-2 border-volt' : 'text-ink/60 hover:text-ink'
    } pb-0.5`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-paper/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(19,23,16,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 md:w-11 md:h-11 bg-volt rounded-2xl flex items-center justify-center -rotate-3 group-hover:rotate-0 transition-transform duration-300">
              <i className="fas fa-bolt text-ink text-lg"></i>
            </div>
            <div className="font-display font-bold text-sm md:text-base leading-none">
              {brandLines[0]}<br />{brandLines.slice(1).join(' ')}
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            <button onClick={() => scrollToSection('bikes')} className="text-sm font-semibold text-ink/60 hover:text-ink transition-colors">
              Велосипеды
            </button>
            <NavLink to="/repair" className={navLinkClass}>Ремонт</NavLink>
            <NavLink to="/couriers" className={navLinkClass}>Курьерам</NavLink>
            <NavLink to="/blog" className={navLinkClass}>Блог</NavLink>
            <button onClick={() => scrollToSection('contacts')} className="text-sm font-semibold text-ink/60 hover:text-ink transition-colors">
              Контакты
            </button>
          </nav>

          <div className="hidden md:block">
            <a
              href={`tel:${phoneClean}`}
              className="inline-flex items-center gap-2 bg-ink text-volt px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:bg-ink-soft"
            >
              <i className="fas fa-phone text-xs"></i>
              {settings.phone}
            </a>
          </div>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Меню"
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-paper border-t border-ink/10">
          <div className="px-4 py-4 space-y-1">
            <button onClick={() => scrollToSection('bikes')} className="block w-full text-left py-3 font-semibold">Велосипеды</button>
            <Link to="/repair" className="block py-3 font-semibold">Ремонт</Link>
            <Link to="/couriers" className="block py-3 font-semibold">Курьерам</Link>
            <Link to="/blog" className="block py-3 font-semibold">Блог</Link>
            <button onClick={() => scrollToSection('contacts')} className="block w-full text-left py-3 font-semibold">Контакты</button>
            <a
              href={`tel:${phoneClean}`}
              className="flex items-center justify-center gap-2 bg-ink text-volt px-5 py-3.5 rounded-full font-bold mt-3"
            >
              <i className="fas fa-phone text-xs"></i>
              {settings.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
