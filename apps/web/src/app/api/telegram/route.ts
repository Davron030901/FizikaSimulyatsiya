import { botToken, isFromTelegram, welcome } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

/** Telegram webhook. Any private message gets the button that opens the lab. */
export async function POST(request: Request): Promise<Response> {
  const token = botToken();
  if (!token || !isFromTelegram(request.headers.get('x-telegram-bot-api-secret-token'), token)) {
    return new Response(null, { status: 404 });
  }
  const update = await request.json().catch(() => null);
  const chat = update?.message?.chat;
  // Mini App buttons are only allowed in private chats.
  if (chat?.type !== 'private' || typeof chat.id !== 'number') return new Response(null);
  return Response.json({ method: 'sendMessage', ...welcome(chat.id) });
}
