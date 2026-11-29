// @ts-check
import { defineConfig } from 'astro/config';

// 静的サイトとしてビルドし、GitHub Actions 経由で GitHub Pages に公開する。
// カスタムドメイン（shoji-null.art）なので `base` は設定しない。
export default defineConfig({
  site: 'https://shoji-null.art',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
