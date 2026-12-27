# PRISMOTOR — Google Sites / editable website kit

## 今回のデザイン変更

スライドのようにページごとに区切る見せ方をやめ、**ひとつながりにスクロールして見ていく、作品紹介サイト**に作り直しました。

- 暗いネイビーをベースに、ゲーム画面のネオンカラーをアクセントに使用
- 作品のスクリーンショットを大きく見せ、説明文は必要な部分だけに整理
- 連番見出し・同じ形のカード・資料風の枠を減らし、写真と余白を中心に構成
- スマートフォンでも見やすいレイアウト
- スクロール時の控えめな表示アニメーション

## ファイル

- `index.html`：ページ内容・文章・画像の配置
- `styles.css`：色、文字、余白、レイアウト
- `script.js`：動画・GitHubリンク・スクロール表示の制御
- `site-config.js`：YouTube IDとプロジェクト一式の共有URLの設定
- `assets/`：ゲーム画面の画像（黒帯を取り除いています）
- `source_media/PRISMOTOR_紹介動画.mp4`：今回指定された作品紹介動画
- `GOOGLE_SITES_CONTENT.md`：Google Sites標準ブロックで再現するための配置案
- `YOUTUBE_UPLOAD_GUIDE.md`：動画掲載の手順

## プレビュー・編集

1. ZIPを展開します。
2. `index.html` をブラウザで開くとプレビューできます。
3. 文章は `index.html`、デザインは `styles.css` で編集できます。
4. YouTube動画を使う場合は `site-config.js` の `youtubeVideoId` に動画IDを入力します。未設定なら同梱MP4が再生されます。
5. GitHubにソースコードを公開したら、`projectUrl` にリポジトリURLを入力します。

## Google Sitesで使うときの注意

Google Sitesの編集画面に、HTML一式をそのまま読み込んで、各文章や画像をGoogle Sitesの標準パーツとして変換する機能はありません。

**Google Sitesの画面内で直接編集したい場合**は、`GOOGLE_SITES_CONTENT.md` の手順に沿って、Google Sites上で画像・テキスト・動画を配置してください。今回のデザインを、カード型のスライドではなく、縦に流れるウェブサイト風の構成にしています。

**HTMLのデザインをそのまま使いたい場合**は、このフォルダをGitHub Pagesなどで公開し、その公開URLをGoogle Sitesの「埋め込む」から挿入します。この方法ではHTML/CSSの編集はファイル側で行います。Google Sitesの文章編集欄から個々のHTML要素を直接編集する形ではありません。

YouTube IDとプロジェクト一式の共有URLは、設定前の空欄にしてあります。存在しないリンクは設定していません。
