import { SECTION_COUNT, TOPIC_COUNT } from '@/lib/lab';
import { createHash, timingSafeEqual } from 'node:crypto';

/**
 * Telegram bot that opens the 3D lab as a Mini App.
 * Only TELEGRAM_BOT_TOKEN is needed; the webhook secret is derived from it.
 */
export const botToken = (): string => process.env.TELEGRAM_BOT_TOKEN?.trim() ?? '';

/** Fixed by the deployment, never taken from the request: anyone may open the setup page. */
export function siteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = vercel ? `https://${vercel}` : (process.env.NEXT_PUBLIC_SITE_URL ?? '');
  return url.trim().replace(/\/$/, '');
}

export const webhookSecret = (token: string): string =>
  createHash('sha256').update(`physicslab-webhook:${token}`).digest('hex');

export function isFromTelegram(header: string | null, token: string): boolean {
  const expected = Buffer.from(webhookSecret(token));
  const given = Buffer.from(header ?? '');
  return given.length === expected.length && timingSafeEqual(given, expected);
}

const lab = (query = ''): { url: string } => ({ url: `${siteUrl()}/lab3d/index.html${query}` });

export const menuButton = () => ({ type: 'web_app', text: 'Ochish', web_app: lab() });

export const DESCRIPTION = `PhysicsLab: ${SECTION_COUNT} ta bo‘lim va ${TOPIC_COUNT} ta 3D tajriba. Fizika va matematikani qo‘lingiz bilan sinab ko‘ring.`;

export const welcome = (chatId: number) => ({
  chat_id: chatId,
  text: `Assalomu alaykum! Bu PhysicsLab — ${TOPIC_COUNT} ta 3D tajribadan iborat fizika va matematika laboratoriyasi.\n\nJismlarni ushlang, torting, qiymatlarni o‘zgartiring va natijani kuzating. Boshlash uchun tugmani bosing.`,
  reply_markup: {
    inline_keyboard: [
      [{ text: '🔬 Laboratoriyani ochish', web_app: lab() }],
      [
        { text: 'Fizika', web_app: lab('?fan=fizika') },
        { text: 'Matematika', web_app: lab('?fan=matematika') },
      ],
      [
        { text: 'На русском', web_app: lab('?til=ru') },
        { text: 'In English', web_app: lab('?til=en') },
      ],
    ],
  },
});

/** Errors name only the method: the request URL holds the token and must not leak. */
export async function callBot<T>(token: string, method: string, body: object = {}): Promise<T> {
  let answer: { ok: boolean; result?: T; description?: string };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    answer = await res.json();
  } catch {
    throw new Error(`${method}: Telegram javob bermadi`);
  }
  if (!answer.ok) throw new Error(`${method}: ${answer.description ?? 'xato'}`);
  return answer.result as T;
}
