import { allTopics, sections } from '../apps/api/prisma/data';
import { startWeb } from './lib/webServer';

/**
 * Saytni uchdan-uchgacha tekshiradi: eski manzillar 3D laboratoriyaga yo'naltiriladi,
 * har bir mavzu sahifasi va u yuklaydigan barcha fayllar ochiladi, sitemap to'liq.
 * `npm run build:web` avval bajarilgan bo'lishi kerak. API va baza kerak emas.
 */

const WEB_PORT = Number(process.env.TEST_WEB_PORT ?? 3111);
const LAB = '/lab3d/index.html';

let failures = 0;

function report(label: string, ok: boolean, detail = ''): void {
  if (!ok) failures += 1;
  console.log(`  ${ok ? 'OK  ' : 'XATO'} ${label}${!ok && detail ? ` — ${detail}` : ''}`);
}

/** Ko'p elementli tekshiruv: bitta qatorda natija, xato bo'lsa birinchi uchtasi. */
function reportAll(label: string, total: number, bad: string[]): void {
  report(`${label}: ${total - bad.length}/${total}`, total > 0 && bad.length === 0, bad.slice(0, 3).join('; '));
}

/** Bir vaqtda 16 tadan so'rov: server ham, tekshiruv ham bemalol ulguradi. */
async function each<T>(items: T[], run: (item: T) => Promise<string | null>): Promise<string[]> {
  const bad: string[] = [];
  const queue = [...items];
  await Promise.all(
    Array.from({ length: 16 }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
        const problem = await run(item);
        if (problem) bad.push(problem);
      }
    }),
  );
  return bad;
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

async function main(base: string): Promise<void> {
  const redirectOf = async (path: string) => {
    const res = await fetch(base + path, { redirect: 'manual' });
    const target = res.headers.get('location');
    return res.status >= 300 && res.status < 400 && target ? target.replace(base, '') : `${res.status}`;
  };
  const expectRedirect = async ([from, to]: readonly [string, string]) => {
    const target = await redirectOf(from);
    return target === to ? null : `${from} → ${target}`;
  };

  console.log("\n  === YO'NALTIRISH ===");
  const old = [
    ['/', LAB],
    ['/bolimlar', LAB],
    ['/qidiruv', LAB],
    ['/qidiruv?q=bosim', `${LAB}?q=bosim`],
    ['/lab3d', LAB],
    ['/laboratoriya', LAB],
    ['/laboratoriya/gidrostatik-bosim.html', '/lab3d/gidrostatik-bosim.html'],
  ] as const;
  for (const [from, to] of old) report(`${from} → ${to}`, !(await expectRedirect([from, to])), await redirectOf(from));
  const sectionLinks = sections.map((s) => [`/bolimlar/${s.slug}`, `${LAB}?bolim=${s.slug}`] as const);
  reportAll("Bo'lim havolalari", sectionLinks.length, await each(sectionLinks, expectRedirect));
  const topicLinks = allTopics.map((t) => [`/simulyatsiya/${t.slug}`, `/lab3d/${t.slug}.html`] as const);
  reportAll('Mavzu havolalari', topicLinks.length, await each(topicLinks, expectRedirect));

  console.log('\n  === SAHIFALAR ===');
  const page = async (label: string, path: string, expected = 200) => {
    const res = await fetch(base + path);
    const html = await res.text();
    report(`${label.padEnd(28)} ${res.status}  ${Math.round(html.length / 1024)} KB`, res.status === expected, path);
    return html;
  };
  const about = await page('Haqida', '/haqida');
  await page('Admin', '/admin');
  await page('Admin login', '/admin/login');
  await page('Manbalar', '/lab3d/sources.html');
  await page("Bo'lim: mavjud emas", '/bolimlar/yoq-bolim', 404);
  await page('Mavzu: mavjud emas', '/simulyatsiya/yoq-mavzu', 404);
  await page('Laboratoriya: mavjud emas', '/lab3d/yoq-mavzu.html', 404);
  await page('404 sahifa', '/mavjud-emas', 404);
  const sitemap = await page('sitemap.xml', '/sitemap.xml');
  const robots = await page('robots.txt', '/robots.txt');
  await page('manifest', '/manifest.webmanifest');
  report("haqida: bo'lim va mavzular soni", about.replace(/<!-- -->/g, '').includes(`${sections.length} ta bo'lim va ${allTopics.length} ta mavzu`.replace(/'/g, '&#x27;')));
  report('robots: sitemap manzili va yopiq admin', robots.includes('/sitemap.xml') && robots.includes('Disallow: /admin'));

  console.log('\n  === 3D LABORATORIYA ===');
  const home = await page('Katalog', LAB);
  const pages = new Map<string, string>([[LAB, home]]);
  const badTopics = await each(allTopics, async (topic) => {
    const path = `/lab3d/${topic.slug}.html`;
    const res = await fetch(base + path);
    const html = await res.text();
    pages.set(path, html);
    if (!res.ok) return `${topic.code}: ${res.status}`;
    if (!html.includes(`data-topic="${topic.slug}"`)) return `${topic.code}: boshqa mavzu ochildi`;
    if (!html.includes(`<h1 id="topic-title">${escapeHtml(topic.titleUz)}</h1>`)) return `${topic.code}: sarlavha yo'q`;
    return null;
  });
  reportAll('Mavzu sahifalari', allTopics.length, badTopics);

  // Sahifalardagi barcha ichki manzillar: skript, uslub, belgi, qo'shni mavzu.
  const files = new Set(allTopics.map((topic) => `/lab3d/thumbs/${topic.slug}.webp`));
  for (const lang of ['ru', 'en']) files.add(`/lab3d/i18n/${lang}.js`);
  for (const [path, html] of pages) {
    for (const [, link] of html.matchAll(/<(?:script|link|a|img)\b[^>]*?\s(?:src|href)="([^"#+]+)"/g)) {
      const url = new URL(link ?? '', base + path);
      if (url.origin === base) files.add(url.pathname);
    }
  }
  const types: Record<string, RegExp> = { js: /javascript/, css: /text\/css/, webp: /image\/webp/, html: /text\/html/, svg: /image\/svg/ };
  const badFiles = await each([...files], async (path) => {
    const res = await fetch(base + path);
    const type = res.headers.get('content-type') ?? '';
    const size = (await res.arrayBuffer()).byteLength;
    if (!res.ok || size === 0) return `${path}: ${res.status}, ${size} b`;
    return types[path.split('.').pop() ?? '']?.test(type) === false ? `${path}: ${type}` : null;
  });
  reportAll('Skript, uslub, rasm va havolalar', files.size, badFiles);

  console.log('\n  === QIDIRUV TIZIMLARI VA XAVFSIZLIK ===');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1] ?? '').pathname);
  reportAll('Sitemapda bor mavzular', allTopics.length, allTopics.filter((t) => !urls.includes(`/lab3d/${t.slug}.html`)).map((t) => t.code));
  report(`Sitemapda ortiqcha manzil yo'q (${urls.length})`, urls.length === allTopics.length + 2);
  const { headers } = await fetch(base + LAB);
  report('X-Content-Type-Options: nosniff', headers.get('x-content-type-options') === 'nosniff');
  report(
    'laboratoriyani faqat Telegram Web iframe ichida ocha oladi',
    headers.get('content-security-policy') === "frame-ancestors 'self' https://web.telegram.org" &&
      !headers.has('x-frame-options'),
  );
  report("X-Powered-By yo'q", !headers.has('x-powered-by'));
  const admin = (await fetch(`${base}/admin/login`)).headers;
  report('Admin sahifasi indekslanmaydi', (admin.get('x-robots-tag') ?? '').includes('noindex'));

  console.log(`\n  Xatolar: ${failures}\n`);
}

startWeb(WEB_PORT)
  .then(({ base, stop }) => main(base).finally(stop))
  .then(() => process.exit(failures === 0 ? 0 : 1))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
