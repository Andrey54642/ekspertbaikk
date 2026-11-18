import { Link } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';

export default function Footer() {
  const { settings } = useBikes();
  const phoneClean = settings.phone.replace(/[^0-9+]/g, '');

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-volt rounded-2xl flex items-center justify-center -rotate-3">
                <i className="fas fa-bolt text-ink"></i>
              </div>
              <div className="font-display font-bold text-sm leading-none">
                ЭКСПЕРТ<br />БАЙК
              </div>
            </div>
            <p className="text-white/50 text-sm max-w-xs">
              Аренда и ремонт электровелосипедов в Краснодаре. Берите байк — покоряйте город.
            </p>
          </div>

          <div className="flex flex-wrap md:justify-center gap-x-6 gap-y-3 text-sm">
            <Link to="/repair" className="text-white/60 hover:text-volt transition-colors">Ремонт</Link>
            <Link to="/couriers" className="text-white/60 hover:text-volt transition-colors">Курьерам</Link>
            <Link to="/blog" className="text-white/60 hover:text-volt transition-colors">Блог</Link>
            <a href={`tel:${phoneClean}`} className="text-white/60 hover:text-volt transition-colors">Позвонить</a>
            <Link to="/admin" className="text-white/30 hover:text-volt transition-colors" aria-label="Админ-панель">
              <i className="fas fa-lock text-xs"></i>
            </Link>
          </div>

          <div className="md:text-right text-sm text-white/50 space-y-1">
            <p>{settings.address}</p>
            <p>{settings.workHours}</p>
            <p className="pt-2">© {new Date().getFullYear()} Эксперт Байк</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
