import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';
import { trackNewsView, getImageUrl } from '../services/apiService';
import { HashtagText, formatPostDate, newsPath } from '../components/newsUtils';
import PhotoLightbox from '../components/PhotoLightbox';

export default function NewsPage() {
  const { channel, msgId } = useParams<{ channel: string; msgId: string }>();
  const { settings, telegramPosts } = useBikes();
  const [views, setViews] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const postId = `${channel}/${msgId}`;
  const post = telegramPosts.find((p) => p.id === postId);

  useEffect(() => {
    if (!channel || !msgId) return;
    const key = `news_viewed_${channel}_${msgId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    trackNewsView(channel, msgId)
      .then((r) => { if (r.views) setViews(r.views); })
      .catch(() => {});
  }, [channel, msgId]);

  useEffect(() => {
    if (post?.text) {
      document.title = `${post.text.slice(0, 60)}${post.text.length > 60 ? '…' : ''} — ${settings.siteName}`;
    }
    return () => { document.title = settings.siteTitle; };
  }, [post, settings.siteName, settings.siteTitle]);

  if (!post) {
    return (
      <div className="pt-32 md:pt-40 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <i className="fas fa-newspaper text-volt text-4xl mb-4"></i>
          <h1 className="font-display font-bold text-2xl uppercase mb-3">Новость не найдена</h1>
          <p className="text-ink/50 mb-6">Возможно, она устарела после последней синхронизации с каналом.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 bg-ink text-volt px-6 py-3 rounded-full font-bold transition-colors hover:bg-ink-soft">
            <i className="fas fa-arrow-left text-sm"></i>Все новости
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = telegramPosts.filter((p) => p.id !== post.id).slice(0, 3);
  const shownViews = views ?? post.views ?? 0;
  const lightboxPhotos = post.photos.length > 0 ? post.photos : post.photo ? [post.photo] : [];

  return (
    <div className="pt-28 md:pt-36 pb-20 md:pb-28">
      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={lightboxPhotos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-ink/50 hover:text-ink font-semibold text-sm transition-colors mb-6">
          <i className="fas fa-arrow-left text-xs"></i>Все новости
        </Link>

        <article className="bg-white rounded-[2rem] border border-ink/8 overflow-hidden">
          {post.photos.length > 1 ? (
            <div className="grid grid-cols-2 gap-2 p-3">
              {post.photos.slice(0, 4).map((photo, i) => (
                <div
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className={`relative rounded-3xl overflow-hidden bg-paper cursor-zoom-in group ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}
                >
                  <img src={getImageUrl(photo)} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
                  <span className="absolute bottom-3 right-3 w-9 h-9 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fas fa-expand"></i>
                  </span>
                </div>
              ))}
            </div>
          ) : post.photo ? (
            <div className="m-3 mb-0 relative rounded-3xl overflow-hidden bg-paper cursor-zoom-in group" onClick={() => setLightboxIndex(0)}>
              <img src={getImageUrl(post.photo)} alt="" className="w-full max-h-[480px] object-cover transition-transform group-hover:scale-[1.02]" />
              <span className="absolute bottom-3 right-3 w-9 h-9 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <i className="fas fa-expand"></i>
              </span>
            </div>
          ) : null}

          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-ink/40 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-volt text-ink text-xs font-bold px-3 py-1.5 rounded-full">
                <i className="fab fa-telegram"></i>Telegram
              </span>
              {post.date && (
                <span><i className="fas fa-calendar mr-1"></i>{formatPostDate(post.date)}</span>
              )}
              <span><i className="fas fa-eye mr-1"></i>{shownViews} просмотров</span>
            </div>

            {post.text ? (
              <div className="space-y-4 text-ink/80 leading-relaxed whitespace-pre-line">
                <HashtagText text={post.text} />
              </div>
            ) : (
              <p className="text-ink/40 italic">В этом посте только фото — откройте его в Telegram.</p>
            )}

            {post.hashtags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8">
                {post.hashtags.map((tag) => (
                  <span key={tag} className="bg-volt/20 text-volt-dark text-sm font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="border-t border-ink/8 mt-8 pt-6">
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-volt px-6 py-3 rounded-full font-bold transition-colors hover:bg-ink-soft"
              >
                <i className="fab fa-telegram"></i>Открыть оригинал в Telegram
              </a>
            </div>
          </div>
        </article>

        {otherPosts.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display font-bold text-2xl uppercase mb-6">Ещё новости</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {otherPosts.map((p) => (
                <Link
                  key={p.id}
                  to={newsPath(p.id)}
                  className="group bg-white rounded-3xl border border-ink/8 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.25)]"
                >
                  <div className="aspect-[16/9] bg-paper overflow-hidden">
                    {p.photo ? (
                      <img src={getImageUrl(p.photo)} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <i className="fas fa-paper-plane text-volt text-3xl"></i>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    {p.date && <div className="text-xs text-ink/40 mb-2"><i className="fas fa-calendar mr-1"></i>{formatPostDate(p.date)}</div>}
                    <p className="text-sm font-semibold line-clamp-2 group-hover:text-volt-dark transition-colors">
                      {p.text || 'Открыть пост в Telegram'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
