import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { copyFile, mkdir } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { basename, extname, join } from 'node:path';
import markdownIt from 'markdown-it';
import sharp from 'sharp';

const OUTPUT = '_site';
// Resized images are kept here between builds (and cached by the deploy workflow)
const IMAGE_CACHE = '.cache/img';

const md = markdownIt({ html: true });
// Links that leave the site open in a new tab. stuff.js relies on this: it only
// handles page transitions for links without target="_blank".
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  if (/^([a-z]+:|\/\/)/i.test(tokens[idx].attrGet('href') ?? '')) {
    tokens[idx].attrSet('target', '_blank');
    tokens[idx].attrSet('rel', 'noopener');
  }
  return self.renderToken(tokens, idx, options);
};

const escapeHtml = md.utils.escapeHtml;

/** URL of a page, given its slug (= file name in src/seiten) */
const seitenUrl = (slug) => (slug === 'index' ? '/' : `/${slug}.html`);

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: '/' });
  eleventyConfig.addWatchTarget('public/css');

  eleventyConfig.addFilter('md', (text) => md.render(text ?? ''));
  eleventyConfig.addFilter('nl2br', (text) =>
    escapeHtml(text ?? '').trim().replace(/\r?\n/g, '<br />'),
  );
  eleventyConfig.addFilter('seitenUrl', seitenUrl);
  eleventyConfig.addFilter('tel', (number) => `tel:${number.replace(/[^+\d]/g, '')}`);
  eleventyConfig.addFilter('linktext', (url) =>
    url.replace(/^https?:\/\//, '').replace(/\/$/, ''),
  );
  eleventyConfig.addFilter('hatBlock', (bloecke, type) =>
    (bloecke ?? []).some((block) => block.type === type),
  );

  // {{ '/referenzen/foo.jpg' | resize(400) }} returns the URL of a smaller copy,
  // which is created after the pages have been written.
  const jobs = new Map();
  eleventyConfig.on('eleventy.before', () => jobs.clear());
  eleventyConfig.addFilter('resize', (url, width) => {
    const source = join('public', decodeURI(url ?? ''));
    if (!url?.startsWith('/') || extname(url) === '.svg') return url;
    if (!existsSync(source)) {
      console.warn(`[resize] Image not found: ${source}`);
      return url;
    }
    const hash = createHash('sha1').update(readFileSync(source)).digest('hex').slice(0, 8);
    const name = `${basename(source, extname(source))}-${hash}-${width}.webp`;
    jobs.set(name, { source, width });
    return encodeURI(`/img/${name}`);
  });
  eleventyConfig.on('eleventy.after', async () => {
    await mkdir(IMAGE_CACHE, { recursive: true });
    await mkdir(join(OUTPUT, 'img'), { recursive: true });
    const queue = [...jobs];
    const worker = async () => {
      for (let job; (job = queue.pop()); ) {
        const [name, { source, width }] = job;
        const cached = join(IMAGE_CACHE, name);
        if (!existsSync(cached)) {
          await sharp(source)
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(cached);
        }
        await copyFile(cached, join(OUTPUT, 'img', name));
      }
    };
    await Promise.all(Array.from({ length: availableParallelism() }, worker));
  });

  // Never deploy a site without a home page, e.g. because it was deleted in the CMS
  eleventyConfig.on('eleventy.before', () => {
    if (!existsSync('src/seiten/index.md')) {
      throw new Error('src/seiten/index.md (Startseite) is missing');
    }
  });

  eleventyConfig.addCollection('referenzen', (api) =>
    api
      .getFilteredByGlob('src/referenzen/*.md')
      .sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity)),
  );
  eleventyConfig.addCollection('seiten', (api) => api.getFilteredByGlob('src/seiten/*.md'));

  return {
    dir: { input: 'src', output: OUTPUT },
    markdownTemplateEngine: false,
  };
}
