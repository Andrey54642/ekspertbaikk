import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { pathname, state } = useLocation();
  const { settings } = useBikes();

  useEffect(() => {
    if (!(state as { scrollTo?: string } | null)?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    if (settings.siteTitle) document.title = settings.siteTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && settings.siteDescription) meta.setAttribute('content', settings.siteDescription);
  }, [settings.siteTitle, settings.siteDescription]);

  useEffect(() => {
    const id = settings.yandexMetrikaId?.trim();
    if (!id || document.getElementById('yandex-metrika')) return;

    const script = document.createElement('script');
    script.id = 'yandex-metrika';
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    script.onload = () => {
      const w = window as unknown as { ym?: (...args: unknown[]) => void };
      if (typeof w.ym === 'function') w.ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
    };
    document.head.appendChild(script);

    const noscript = document.createElement('noscript');
    noscript.innerHTML = `<div><img src="https://mc.yandex.ru/watch/${id}" style="position:absolute; left:-9999px;" alt="" /></div>`;
    document.body.appendChild(noscript);
  }, [settings.yandexMetrikaId]);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
