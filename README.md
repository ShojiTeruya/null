# shoji-null.art

瑛彌 翔弛 / Shoji Teruya のポートフォリオサイト。[Astro](https://astro.build) で静的サイトとしてビルドし、GitHub Actions で GitHub Pages に公開しています。

## 構成

| URL | 内容 |
| --- | --- |
| `/` ・ `/en/` | トップ（日本語・英語） |
| `/works/<slug>/` ・ `/en/works/<slug>/` | 作品ごとのページ |
| `/about/` ・ `/en/about/` | 略歴 |
| `/sitemap.xml` | サイトマップ（日英の対応つき） |

## 編集する場所

- **作品の追加・変更**：`src/data/works.ts`（画像は `src/assets/works/` に置く）
  - 追加した作品は、トップの目次と口絵（全面図版）に自動で並ぶ。口絵に出さない場合は `featured: false`
  - 漆芸（`category: 'urushi'`）の作品の頁は、自動で黒い頁になる
- **名前・ステートメント・選出歴・文言**：`src/data/site.ts`
- **デザイン**：`src/styles/global.css`

画像は元の高画質ファイル（JPG）を置くだけで、ビルド時に AVIF / WebP の各サイズが自動で生成されます。

## 手元での確認

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に本番用ファイルを出力
```

## 公開

`main` に push すると `.github/workflows/deploy.yml` が実行され、自動で公開されます。
Google Analytics のタグ（`src/layouts/Base.astro`）は Search Console の所有権確認にも使われているため、削除しないでください。
