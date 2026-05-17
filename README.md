# SEKAI

国際ニュースを「ポジティブな視点」と「ネガティブな視点」の両方で並べて読み比べる、日本語のキュレーションメディア。

> 🌏 ひとつのニュースを、ふたつの目で見る。

## コンセプト

- 同じ国際トピックに対して **対立する2つの視点の記事** を並列表示
- すべての記事は **日本語** で要約・翻訳
- 各視点に **ソース元（BBC・Reuters・AP・Guardian 等）と原文リンク** を明記
- メディアリテラシーを高めるための比較体験を提供

## 重要なお知らせ

本リポジトリに収録されている記事はすべて、メディアリテラシー教育とプロトタイプ実装を目的とした **サンプルデータ** です。実在の報道機関名は引用元として表示していますが、各記事の文面は本プロジェクト独自に作成したものであり、特定の報道を引用したものではありません。「原文を読む」リンクは各報道機関のトップページに遷移します。

## 技術スタック

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- デプロイ: [Vercel](https://vercel.com/)

## ローカル開発

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## ビルド

```bash
npm run build
npm start
```

## ディレクトリ構成

```
app/
  layout.tsx           # 共通レイアウト（Header / Footer）
  page.tsx             # トップページ（カード一覧 + カテゴリフィルタ）
  article/[id]/page.tsx # 比較ビュー（ポジ／ネガ並列）
  globals.css          # Tailwind + 共通スタイル
components/
  Header.tsx           # 虹色グラデーションロゴ
  Footer.tsx
  ArticleCard.tsx      # 一覧のカード
  ComparisonView.tsx   # 左右並列の比較ビュー
  CategoryFilter.tsx   # カテゴリ絞り込み（クライアントコンポーネント）
  PerspectiveBadge.tsx
  SourcePanel.tsx
data/
  articles.ts          # 記事データ（型付き）
lib/
  types.ts             # 型定義とラベル
```

## 記事を追加する

`data/articles.ts` の `articles` 配列に `Article` 型のオブジェクトを追加するだけです。各記事には:

- `topic` / `lead` / `category` / `region` / `publishedAt`
- `hero`: グラデーションの Tailwind 色（例: `{ from: "cyan-400", via: "blue-500", to: "purple-600" }`）
- `positive` / `negative`: それぞれ `Perspective` 型（タイトル、要約、本文、ソース、原文URL、視点ラベル）

## 将来の API 連携

`data/articles.ts` をサーバー側のデータフェッチャ（例えば `lib/fetchArticles.ts`）に差し替えることで、NewsAPI などの外部ソースや翻訳APIと連携できる設計になっています。CORS や API キー保護のためにはNext.jsのサーバーコンポーネント または `app/api/*` ルート（Vercel Functions）を経由してください。

## ライセンス

MIT
