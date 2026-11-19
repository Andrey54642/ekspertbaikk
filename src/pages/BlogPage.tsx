import { useBikes } from '../context/BikeContext';
import { TelegramPost } from '../types';

function HashtagText({ text }: { text: string }) {
  const parts = text.split(/(#[^\s#.,!?;:()"'\][]+)/u);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('#') ? (
          <span key={i} className="text-volt-dark font-semibold">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function formatPostDate(iso: string) {
  const date = new Date(iso);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

function TelegramCard({ post }: { post: TelegramPost }) {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white rounded-[2rem] border border-ink/8 overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.3)] flex flex-col"
    >
      <div className="m-3 mb-0 rounded-3xl bg-ink aspect-[16/9] flex items-center justify-center relative overflow-hidden">
        {post.photo ? (
          <img
            src={post.photo}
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
        {post.date && (
          <div className="flex items-center gap-3 text-xs text-ink/40 mb-3">
            <span><i className="fas fa-calendar mr-1"></i>{formatPostDate(post.date)}</span>
          </div>
        )}
        {post.text ? (
          <p className="text-ink/60 text-sm line-clamp-4 mb-3 whitespace-pre-line">
            <HashtagText text={post.text} />
          </p>
        ) : (
          <p className="text-ink/40 text-sm mb-3 italic">Открыть пост в Telegram</p>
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
    </a>
  );
}

export default function BlogPage() {
  const { settings, content, telegramPosts } = useBikes();
  const blog = content.blog;
  const useTelegram = settings.telegramEnabled;

  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {telegramPosts.map((post) => (
                <TelegramCard key={post.id} post={post} />
              ))}
            </div>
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
