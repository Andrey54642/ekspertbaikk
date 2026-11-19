export function HashtagText({ text }: { text: string }) {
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

export function formatPostDate(iso: string) {
  const date = new Date(iso);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function newsPath(postId: string) {
  const [channel, msgId] = postId.split('/');
  return `/news/${channel}/${msgId}`;
}
