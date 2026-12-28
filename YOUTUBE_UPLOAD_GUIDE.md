# YouTube動画設定メモ

## 使用する動画

同梱の `source_media/PRISMOTOR_紹介動画.mp4`（約1分37秒）を使用してください。Google Sitesとこのサイトの動画枠に表示するには、先にYouTubeへアップロードします。

## 投稿情報案

**タイトル**

PRISMOTOR | 3D Action Game - Gameplay Portfolio

**説明文**

PRISMOTORは、車を左右に操作し、前方のブロックをショットで破壊する3Dアクションゲームです。
ブロックを破壊してスコアを獲得し、レベルを進めながらハイスコアを目指します。

開発環境：Visual Studio 2026 / C++20 / DirectX 11 / DirectXTK
操作：← / →、SPACE、C、ESC、T

**公開設定**

就職活動用のポートフォリオとして採用担当者に共有する場合は、共有相手が閲覧できる公開設定にします。検索に表示させたくない場合は「限定公開」を選び、サイトに埋め込みます。

## サイトへの反映

1. YouTubeへ動画をアップロードします。
2. 動画URLの `v=` の後ろにある文字列（動画ID）をコピーします。
3. `site-config.js` の `youtubeVideoId` に入力します。
4. Google Sitesを標準ブロックで作る場合は、HOMEページで「挿入」→「YouTube」から動画を追加します。
