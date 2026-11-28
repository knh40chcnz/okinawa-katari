# わったーのうちなー（okinawa-katari）

沖縄のローカルガイドやおじいおばあから聞いた話を記録し、語り継ぐための多言語サイト。
運営は kanaha さん一人（コードは書かない）。Claude が記事化・翻訳・公開を担当する。
返答は日本語で。

## 仕組み
- Astro の静的サイト。完全無料で運用する（有料サービスを足さない）。
- 公開先は Cloudflare Pages（main ブランチを自動公開）。
- 言語：`src/i18n/ui.ts` の `languages`。現在は ja / en。韓国語・中国語は後から追加予定。
- URL は `/ja/...`、`/en/...`。

## サイトの構成（2026-11-28 マガジン風に変更）
- 二本立て：「読みもの」（記事、`src/content/articles/`）と「うちなんちゅから学ぶ」（語り、`src/content/stories/`、URLは /voices/）。メニューは「うちなんちゅから学ぶ／記事／次に行きたい場所（places カテゴリを地図で、/places/）／About us」。
- 記事のカテゴリ：places（旅する）/ music（聴く）/ food（食べる）/ culture（暮らす）/ nature（自然）/ history（歴史）。`src/i18n/ui.ts` の `categories`。
- デザイン（2026-11-28、kanaha さんが 100th.nittoh-tea.com に寄せたいと希望）：生成りの紙に赤瓦色（`--ink`）の一色刷り。流れる帯、大きなロゴ（Dela Gothic One）、丸い枠のボタン、罫線で区切った記事グリッド（カテゴリ色の額縁＋大きな番号）、もっとみる。
- トップの表紙記事は `featured: true` の記事（なければ最新）。

## 写真
- kanaha さんが撮った写真を使う。`src/assets/photos/` に置き、記事の `cover` から相対パスで指す（例：`../../../assets/photos/xxx.jpg`）。Astro が自動で縮小・最適化する。
- 写真はチャットで受け取る（アップロードは `/mnt/project-files/uploads/hearth/` に入る）。
- kanaha さんから受け取った写真（HEIC）は JPG に変換して `/mnt/project-files/photos-jpg/` に保存済み（2026-11-28、79枚）。撮影場所は未確認なので、記事に使うときは場所を kanaha さんに確認する。

## 記事・話（語り）の追加
- 記事 = `src/content/articles/<言語>/<ID>.md`、語り = `src/content/stories/<言語>/<ID>.md`。同じ話の各言語版は同じファイル名にする。
- 項目の定義は `src/content.config.ts`。title / dek / summary に「: 」を含むときは引用符で囲む。
- kanaha さんがチャットで話した内容を、話し言葉の雰囲気を残して日本語の記事にし、英語版を作る（`translatedByAI: true`）。
- うちなーぐちは標準語に置き換えず、原語で残して `words` に読みと意味を載せる。
- 再話（kanaha さんが過去に聞いた話）は `narrator` に「kanaha（〇〇で聞いた話）」、元の話し手は名前を出さず地域と世代だけを `source` に書く。
- 拝所・御嶽・希少な生き物の `location` は市町村の中心などにぼかす。
- 見本データ（`sample: true`）は本物の話が入ったら削除する。

## 確認
`npm run build` が通ること。
