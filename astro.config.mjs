import { defineConfig } from 'astro/config';

const base = '/Portfolio';

export default defineConfig({
  site: 'https://igosain08.github.io',
  base,
  trailingSlash: 'always',
  // Addresses from the previous site that people may have saved.
  redirects: {
    '/projects/': `${base}/#work`,
    '/contact/': `${base}/#contact`,
    '/resume/': `${base}/Ishaan-Gosain-Resume.pdf`,
  },
});
