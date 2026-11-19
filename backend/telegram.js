const TME_HISTORY_URL = (username) => `https://t.me/s/${encodeURIComponent(username.replace(/^@/, ''))}`;

function decodeEntities(html) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return html
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (m, name) => named[name] ?? m)
    .replace(/&#(\d+);/g, (m, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (m, code) => String.fromCodePoint(parseInt(code, 16)));
}

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<a [^>]*class="tgme_widget_message_hashtag"[^>]*>([\s\S]*?)<\/a>/gi, '$1')
      .replace(/<[^>]+>/g, '')
  ).trim();
}

function extractHashtags(text) {
  const tags = [];
  const re = /(^|[\s(\[«])#([^\s#.,!?;:()"'\][]+)/gu;
  let m;
  while ((m = re.exec(text)) !== null) {
    const tag = '#' + m[2];
    if (!tags.includes(tag)) tags.push(tag);
  }
  return tags;
}

function parseHistoryPage(html) {
  const posts = [];
  const chunks = html.split('tgme_widget_message_wrap');

  for (const chunk of chunks) {
    const postMatch = chunk.match(/data-post="([^"]+)"/);
    if (!postMatch) continue;

    const timeMatch = chunk.match(/<time datetime="([^"]+)"/);
    const photoRe = /background-image:url\('([^']+)'\)/g;
    const photos = [];
    let pm;
    while ((pm = photoRe.exec(chunk)) !== null) {
      if (!photos.includes(pm[1])) photos.push(pm[1]);
    }

    const textMatch = chunk.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    const text = textMatch ? htmlToText(textMatch[1]) : '';

    if (!text && photos.length === 0) continue;

    posts.push({
      id: postMatch[1],
      text,
      photo: photos[0] || '',
      photos,
      date: timeMatch ? timeMatch[1] : '',
      link: `https://t.me/${postMatch[1]}`,
      hashtags: extractHashtags(text),
    });
  }

  return posts;
}

async function fetchChannelPosts(username, { limit = 20, timeoutMs = 15000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(TME_HISTORY_URL(username), {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' },
    });
    if (!response.ok) {
      throw new Error(`t.me вернул ошибку ${response.status} — проверьте, что канал публичный`);
    }
    const html = await response.text();
    if (html.includes('tgme_page_extra') && html.includes('channel not found') === false && !html.includes('tgme_channel_history')) {
      // страница существует, но истории нет — канал приватный
    }
    if (!html.includes('tgme_channel_history')) {
      throw new Error('Канал не найден или не публичный');
    }
    return parseHistoryPage(html).slice(0, limit);
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { fetchChannelPosts, parseHistoryPage };
