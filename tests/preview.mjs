import { preview } from 'astro';
import { spawn } from 'node:child_process';
const server = await preview({ server: { host: '127.0.0.1', port: 4478 } });
try {
  const base = new URL(process.env.PAGES_URL || 'https://afetteknolojileri.com')
    .pathname;
  process.env.SITE = 'http://127.0.0.1:' + server.port + base;
  for (const test of ['browser', 'interactions', 'software']) {
    await new Promise((resolve, reject) => {
      const task = spawn(process.execPath, ['tests/' + test + '.mjs'], {
        stdio: 'inherit',
      });
      task.on('error', reject);
      task.on('exit', (code) =>
        code === 0 ? resolve() : reject(Error(test + ' failed: ' + code)),
      );
    });
  }
} finally {
  await server.stop();
}
