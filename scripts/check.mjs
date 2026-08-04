import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const slugs = [
  '01-rota','02-assistente','03-autonomia','04-sprint','05-professor-ia',
  '06-mergulho','07-evolucao','08-familia','09-diagnostico','10-oferta'
];

await Promise.all([
  access(resolve(root, 'index.html')),
  access(resolve(root, 'assets/site.css')),
  access(resolve(root, 'assets/site.js')),
  ...slugs.map(slug => access(resolve(root, 'versoes', slug, 'index.html')))
]);

const rootHtml = await readFile(resolve(root, 'index.html'), 'utf8');
for (const slug of slugs) {
  if (!rootHtml.includes(`/versoes/${slug}/`)) throw new Error(`Galeria sem link para ${slug}`);
  const html = await readFile(resolve(root, 'versoes', slug, 'index.html'), 'utf8');
  if (!html.includes('/assets/site.css') || !html.includes('/assets/site.js')) {
    throw new Error(`Assets ausentes em ${slug}`);
  }
  if (!html.includes('data-version=')) throw new Error(`Seletor ausente em ${slug}`);
}

console.log(`OK: galeria + ${slugs.length} versões verificadas.`);
