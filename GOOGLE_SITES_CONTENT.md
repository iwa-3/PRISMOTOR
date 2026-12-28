# Google Sites用ページ構成・貼り付け原稿

この原稿は、Google Sitesの標準ブロックで組み立てるとき用です。ページ名や見出し、文章はGoogle Sites上で自由に編集できます。

## 推奨サイト構成

### 1. HOME
**ページタイトル：** PRISMOTOR | GAME PORTFOLIO  
**メイン見出し：** PRISMOTOR  
**サブタイトル：** NEON CITY / DIGITAL HIGHWAY  
**キャッチコピー：** 狙いを定め、ブロックを撃ち抜く。  
**紹介文：** 近未来の道路を舞台にした、車を操作して前方のブロックを破壊する3Dアクションゲームです。  
**配置：** タイトル画像を大きく配置。下にYouTubeの作品紹介動画を埋め込み、「作品概要」「ゲーム紹介」「開発情報」へのボタンを配置。

### 2. GAME
**ページタイトル：** GAME INTRODUCTION  
**見出し：** 車を操作して、ブロックを狙い撃つ。  
**ゲーム概要：** 車を左右に動かし、前方のブロックをショットで破壊する3Dアクションゲームです。ブロックを破壊してスコアを獲得し、レベルを進めながらハイスコアを目指します。

**操作方法**
- ← / →：車を左右に移動
- SPACE：開始・ショット・リトライ
- C：カメラ切り替え
- ESC：ゲーム終了
- T：リザルト画面からタイトルへ

**基本的なプレイの流れ**
1. 位置を合わせる：← / → で車を左右に移動。
2. ショットを撃つ：SPACE で前方を狙う。
3. 破壊して加点：ブロック破壊でポイント獲得。

**レベルの変化：** 動画内では LEVEL 1 から LEVEL 6 まで進行。ブロックの並び方や獲得ポイントを確認できます。

**リザルト：** プレイ終了後はスコア・到達レベル・プレイ時間・ベストスコアを表示。SPACEでリトライ、Tでタイトルへ戻ります。

### 3. DEVELOPMENT
**ページタイトル：** DEVELOPMENT / HIGHLIGHTS  
**開発環境：**
- プラットフォーム：Windows PC / キーボード操作
- 開発環境：Visual Studio 2026
- 言語：C++20
- 描画：DirectX 11 / DirectXTK

**アピールポイント**
1. 奥行きを意識した3D画面：手前の車と奥のブロックを配置し、狙う位置を把握しやすい画面を構成。
2. 操作と結果がつながる仕組み：左右移動・ショット・ブロック破壊・スコア加算を一連のプレイに実装。
3. 近未来のビジュアルと進行：ネオン街の背景とレベルごとの配置変化、結果表示でプレイの流れを演出。

**ソースコード：** 公開したGitHubリポジトリへのリンクボタンを設置。

### 4. CAREER DIRECTION
**ページタイトル：** CAREER DIRECTION  
**見出し：** プログラミングを軸に、映像や空間を動かす仕事へ。  
**本文：** ライブ・コンサートの大型LEDスクリーン向け映像や、ステージ空間の演出に関心があります。ゲーム制作で学んだリアルタイム描画や入力処理を活かし、インタラクティブエンジニアやリアルタイムCGエンジニアを目指しています。

## ページに置く素材

- HOME：`assets/cover.jpg`
- GAME：`assets/overview.jpg`、`assets/play-screen.jpg`、`assets/flow-1.jpg`、`assets/flow-2.jpg`、`assets/flow-3.jpg`、`assets/level-1.jpg`、`assets/level-4.jpg`、`assets/level-6.jpg`、`assets/result.jpg`
- VIDEO：YouTubeにアップロードした作品紹介動画
- SOURCE：公開したGitHubリポジトリ

## Google Sitesでの組み立て方

1. Google Sitesで新しいサイトを作成し、サイト名を「PRISMOTOR | GAME PORTFOLIO」にします。
2. 右側の「ページ」から HOME / GAME / DEVELOPMENT / CAREER DIRECTION の4ページを作成します。
3. 各ページに上記の見出し・文章を追加し、画像はこのフォルダの `assets` から挿入します。
4. HOMEの動画位置で「挿入」→「YouTube」から公開済み動画を追加します。
5. DEVELOPMENTの「ソースコードを見る」ボタンにGitHubリポジトリのURLを設定します。
6. 公開前に、YouTube動画とGitHubリポジトリが閲覧可能な公開設定になっているか確認します。

Google Sitesは文章・画像・YouTube動画・外部ページ・HTML/CSS/JavaScriptの埋め込みに対応しています。標準ブロックで作成すれば、サイト編集画面から文章や画像を直接変更できます。


## YouTube動画を設定する

ライブラリ内にある `就職作品動画.mp4`（約2分07秒）をYouTubeへアップロードし、動画ページのURLに含まれる動画IDを `site-config.js` の `youtubeVideoId` に入力します。Google Sitesの標準ブロックで作る場合は、HOMEページの動画位置で「挿入」→「YouTube」から同じ動画を選びます。

## GitHubソースを設定する

GitHubには、車モデル素材だけではなく、Visual Studioのソリューション（.sln/.vcxproj）とC++ソース（.cpp/.h）、必要なリソース・READMEを含めたプロジェクト一式を公開します。公開リポジトリURLを `site-config.js` の `githubUrl` に入力します。ソース一式が揃う前は、GitHubボタンを公開しないでください。
