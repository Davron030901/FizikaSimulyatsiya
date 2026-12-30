import { spawn } from 'node:child_process';

/** `npm run build:web` bilan yig'ilgan saytni ko'taradi va javob bera boshlashini kutadi. */
export async function startWeb(port: number): Promise<{ base: string; stop: () => void }> {
  const web = spawn('../../node_modules/.bin/next', ['start', '-p', String(port)], {
    cwd: 'apps/web',
    stdio: 'ignore',
  });
  const base = `http://127.0.0.1:${port}`;

  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (web.exitCode !== null) break;
    try {
      if ((await fetch(`${base}/robots.txt`)).ok) return { base, stop: () => web.kill() };
    } catch {
      /* hali ko'tarilmagan */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  web.kill();
  throw new Error("Sayt ko'tarilmadi. Avval `npm run build:web` ni ishga tushiring.");
}
