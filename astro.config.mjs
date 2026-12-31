// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://conservationlab.jp',
  output: 'static',
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    routing: {
      prefixDefaultLocale: false, // 日本語は /ja/ なしでアクセス可能
    },
  },
});
