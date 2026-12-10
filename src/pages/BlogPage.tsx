import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';
import { TelegramPost } from '../types';
import { getImageUrl } from '../services/apiService';
import { HashtagText, formatPostDate, newsPath } from '../components/newsUtils';

type NewsFilter = 'new' | 'popular' | 'old' | 'photo';

const filterTabs: { id: NewsFilter; label: string; icon: string }[] = [
  { id: 'new', label: 'Сначала новые', icon: 'fa-bolt' },
  { id: 'popular', label: 'Популярные', icon: 'fa-fire' },
  { id: 'old', label: 'Сначала старые', icon: 'fa-clock-rotate-left' },
  { id: 'photo', label: 'С фото', icon: 'fa-image' },
];

function sortPosts(posts: TelegramPost[], filter: NewsFilter) {
  const byDateDesc = (a: TelegramPost, b: TelegramPost) => new Date(b.date).getTime() - new Date(a.date).getTime();
  const copy = [...posts];
  switch (filter) {
    case 'new':
      return copy.sort(byDateDesc);
    case 'old':
      return copy.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    case 'popular':
      return copy.sort((a, b) => (b.views || 0) - (a.views || 0) || byDateDesc(a, b));
    case 'photo':
      return copy.filter((p) => p.photo).sort(byDateDesc);
  }
}

function TelegramCard({ post }: { post: TelegramPost }) {
  return (
    <Link
      to={newsPath(post.id)}
      className="group bg-white rounded-[2rem] border border-ink/8 overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.3)] flex flex-col"
    >
      <div className="m-3 mb-0 rounded-3xl bg-ink aspect-[16/9] flex items-center justify-center relative overflow-hidden">
        {post.photo ? (
          <img
            src={getImageUrl(post.photo)}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #d9f524 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}></div>
            <i className="fas fa-paper-plane text-volt text-5xl group-hover:scale-110 transition-transform duration-300"></i>
          </>
        )}
        <span className="absolute top-3 left-3 bg-volt text-ink text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
          <i className="fab fa-telegram"></i>Telegram
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-ink/40 mb-3">
          {post.date && (
            <span><i className="fas fa-calendar mr-1"></i>{formatPostDate(post.date)}</span>
          )}
          <span><i className="fas fa-eye mr-1"></i>{post.views || 0}</span>
        </div>
        {post.text ? (
          <p className="text-ink/60 text-sm line-clamp-4 mb-3 whitespace-pre-line">
            <HashtagText text={post.text} />
          </p>
        ) : (
          <p className="text-ink/40 text-sm mb-3 italic">Открыть пост</p>
        )}
        {post.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {post.hashtags.slice(0, 5).map((tag) => (
              <span key={tag} className="bg-volt/20 text-volt-dark text-xs font-semibold px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const { settings, content, telegramPosts } = useBikes();
  const blog = content.blog;
  const useTelegram = settings.telegramEnabled;
  const [filter, setFilter] = useState<NewsFilter>('new');

  const sortedPosts = useMemo(() => sortPosts(telegramPosts, filter), [telegramPosts, filter]);

  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 -rotate-1">
            {blog.tag}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase leading-[1.15] mb-4">
            {blog.titleTop} <span className="hl">{blog.titleAccent}</span>
          </h1>
          <p className="text-ink/60 text-lg">
            {blog.subtitle}
          </p>
        </div>

        {useTelegram ? (
          telegramPosts.length > 0 ? (
            <>
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                      filter === tab.id
                        ? 'bg-ink text-volt'
                        : 'bg-white border border-ink/10 text-ink/50 hover:text-ink'
                    }`}
                  >
                    <i className={`fas ${tab.icon} mr-1.5`}></i>{tab.label}
                  </button>
                ))}
              </div>

              {sortedPosts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedPosts.map((post) => (
                    <TelegramCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-[2rem] border border-ink/8 p-12 text-center">
                  <i className="fas fa-image text-volt text-4xl mb-4"></i>
                  <p className="text-ink/50">Нет постов с фото. Выберите другой фильтр.</p>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-[2rem] border border-ink/8 p-12 text-center">
              <i className="fas fa-paper-plane text-volt text-4xl mb-4"></i>
              <p className="text-ink/50">Посты ещё не загружены. Нажмите «Синхронизировать сейчас» в админ-панели (вкладка «Блог»).</p>
            </div>
          )
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blog.articles.map((a) => (
              <article
                key={a.title}
                className="group bg-white rounded-[2rem] border border-ink/8 overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.3)] cursor-pointer"
              >
                <div className="m-3 mb-0 rounded-3xl bg-ink aspect-[16/9] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #d9f524 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}></div>
                  <i className={`fas ${a.icon} text-volt text-5xl group-hover:scale-110 transition-transform duration-300`}></i>
                  <span className="absolute top-3 left-3 bg-volt text-ink text-xs font-bold px-3 py-1 rounded-full">
                    {a.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-ink/40 mb-3">
                    <span><i className="fas fa-calendar mr-1"></i>{a.date}</span>
                    <span><i className="fas fa-clock mr-1"></i>{a.read}</span>
                  </div>
                  <h2 className="font-display font-bold text-base mb-2 leading-snug group-hover:text-volt-dark transition-colors">
                    {a.title}
                  </h2>
                  <p className="text-ink/50 text-sm line-clamp-2">{a.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
