import { mkdir, cp, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

for (const file of ['index.html', 'styles.css', 'app.js', 'services']) {
  await cp(file, `dist/${file}`, { recursive: true });
}

await cp('public', 'dist', { recursive: true });

console.log('Static production files built in dist/');
