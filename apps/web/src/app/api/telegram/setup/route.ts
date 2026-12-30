import { botToken, callBot, DESCRIPTION, menuButton, siteUrl, webhookSecret } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

const say = (text: string, status = 200): Response =>
  new Response(text, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });

/**
 * Opened once in a browser after the token is set: connects the bot to this site.
 * Safe to repeat and to leave public, every value comes from the deployment itself.
 */
export async function GET(): Promise<Response> {
  const token = botToken();
  const site = siteUrl();
  if (!token) {
    return say('TELEGRAM_BOT_TOKEN topilmadi. Uni sozlamalarga qo‘shib, saytni qayta deploy qiling.', 503);
  }
  if (!site.startsWith('https://')) {
    return say('Sayt manzili https:// bilan boshlanishi kerak. NEXT_PUBLIC_SITE_URL ni tekshiring.', 503);
  }
  try {
    const bot = await callBot<{ username: string }>(token, 'getMe');
    await callBot(token, 'setWebhook', {
      url: `${site}/api/telegram`,
      secret_token: webhookSecret(token),
      allowed_updates: ['message'],
    });
    await callBot(token, 'setChatMenuButton', { menu_button: menuButton() });
    await callBot(token, 'setMyCommands', {
      commands: [{ command: 'start', description: 'Laboratoriyani ochish' }],
    });
    // A description written by hand in BotFather is kept.
    const about = await callBot<{ description: string }>(token, 'getMyDescription');
    if (!about.description) await callBot(token, 'setMyDescription', { description: DESCRIPTION });
    return say(`Tayyor! Bot saytga ulandi.\n\nBot: https://t.me/${bot.username}\nOchiladigan sahifa: ${site}/lab3d/index.html`);
  } catch (error) {
    return say(`Bot ulanmadi. ${error instanceof Error ? error.message : ''}\nTokenni tekshirib, sahifani yangilang.`, 502);
  }
}
