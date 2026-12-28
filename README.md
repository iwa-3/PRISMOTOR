# PRISMOTOR Portfolio Website

PRISMOTORの作品紹介サイト用ソース一式です。HTML/CSS/JavaScriptと画像は編集できます。

## ファイル構成

- `index.html` - サイト本体
- `styles.css` - デザイン・レイアウト
- `script.js` - YouTube動画とGitHubリンクの表示制御
- `site-config.js` - YouTube動画IDとGitHub URLの設定
- `assets/` - アップロードされた作品紹介資料から切り出した画像
- `GOOGLE_SITES_CONTENT.md` - Google Sitesの標準ブロックで再構成するためのページ構成と原稿

## 先に設定すること

`site-config.js` を開き、次の2か所を設定します。

```js
window.PRISMOTOR_CONFIG = {
  youtubeVideoId: "YouTubeの動画ID",
  githubUrl: "https://github.com/ユーザー名/リポジトリ名"
};
```

YouTubeの動画IDは、例えば `https://www.youtube.com/watch?v=abcdefghijk` の `abcdefghijk` の部分です。

## ローカルで確認

`index.html` をブラウザで開けば確認できます。YouTubeとGitHubの設定が空欄の場合は、動画・ソースコードの準備中表示になります。

## GitHub Pagesで公開する

1. GitHubで新しい公開リポジトリを作成します。
2. このフォルダの中身（`index.html`、CSS、JS、`assets`など）をリポジトリの最上位にアップロードします。
3. GitHubのリポジトリで Settings → Pages を開きます。
4. Build and deployment の Source を「Deploy from a branch」にし、Branchを `main` / `/(root)` に設定して保存します。
5. 表示される公開URLを開いて表示を確認します。

## Google Sitesに載せる方法

### 方法A：Google Sites標準ブロックで編集する

`GOOGLE_SITES_CONTENT.md` の4ページ構成に沿ってGoogle Sites上で文章・画像・動画・リンクを追加します。サイトの文章や画像をGoogle Sitesの編集画面で直接変更できる方法です。

### 方法B：GitHub Pages版を埋め込む

GitHub Pagesで公開したURLを、Google Sitesの「挿入」→「埋め込む」→「URL」で追加します。埋め込み部分はこのリポジトリ側のHTML/CSSを編集して更新します。Google Sitesの標準テキストブロックとして編集する方式とは異なります。

## 編集のポイント

- 文章：`index.html` または `GOOGLE_SITES_CONTENT.md`
- 色・余白・文字サイズ：`styles.css` の先頭にあるCSS変数
- YouTube / GitHub URL：`site-config.js`
- 画像の差し替え：`assets/` 内の画像を差し替え、必要に応じて `index.html` のファイル名も変更

## 内容について

掲載文・画面画像は、提供されたPRISMOTORゲーム紹介資料をもとにしています。YouTubeに掲載する動画素材として、`source_media/PRISMOTOR_紹介動画.mp4`（約1分37秒）を使用します。今回このチャットで指定された動画を同梱しています。YouTubeへアップロード後、動画IDを `site-config.js` に設定してください。

GitHub用のC++ソースコード一式（Visual Studioの.sln/.vcxproj、.cpp/.h）は、今回確認できる資料内には揃っていません。元のプロジェクトフォルダをGitHubに公開したあと、公開リポジトリURLを `site-config.js` に設定してください。車モデル素材だけのZIPや、部分的なコードテキストをゲーム本体のソース一式として掲載しないようにしてください。
