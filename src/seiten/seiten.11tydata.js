import { basename } from 'node:path';

const slug = (data) => basename(data.page.inputPath, '.md');

export default {
  layout: 'seite.njk',
  // The file name is the URL: src/seiten/foo.md -> /foo.html
  permalink: (data) => `/${slug(data)}.html`,
  eleventyComputed: { slug },
};
