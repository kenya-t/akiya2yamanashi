# プロジェクト構成

このファイルは、`akiya` の現在の構成と開発時の基本情報をまとめたものです。

## 概要

- React と Vite を使用した「やまなし空き家マップ」。企業向けに山梨県内の架空の賃貸物件を検索し、詳細の閲覧と問い合わせの模擬送信ができる。
- 一覧から物件を選ぶと地図が移動し、対応するピンと物件情報を表示する。地図上のピンからも物件を選べる。
- 言語は JavaScript / JSX。UI は shadcn/ui、Tailwind CSS、画面固有の CSS で構成する。
- JavaScript のモジュール形式は ESM（`package.json` の `"type": "module"`）。
- バックエンド、データベース、ルーティング、外部の状態管理ライブラリは未導入。

## 技術スタック

依存パッケージの確定バージョンは `package-lock.json` に基づく。更新時は `package.json` とあわせて確認する。

| 技術 | バージョン | 用途・設定 |
| --- | --- | --- |
| Node.js | `24.22.3` | `.node-version` で指定。確認時の実行環境も同じバージョン |
| npm | `11.19.1` | 確認時の実行環境。バージョン指定はなく、`package-lock.json` で依存関係を管理 |
| React | `19.3.1`（指定: `^19.3.1`） | UI の構築 |
| React DOM | `19.3.1`（指定: `^19.3.1`） | ブラウザーへの描画 |
| Vite | `8.3.8`（指定: `^8.3.6`） | 開発サーバー、HMR、本番ビルド |
| `vite-plugin-singlefile` | `2.3.4` | JavaScript と CSS を配布用 HTML に埋め込む |
| `@vitejs/plugin-react` | `6.3.0`（指定: `^6.1.2`） | Vite の React 対応 |
| Leaflet | `1.9.4` | 地図とピンの表示、地図操作 |
| React Leaflet | `5.0.0` | Leaflet を React から操作 |
| Tailwind CSS | `4.3.5` | UI のスタイル。Vite プラグインで処理 |
| shadcn/ui | JSX コンポーネント | ボタン、バッジ、カレンダー、ポップオーバー、日付選択。設定は `components.json` |
| React DayPicker | `10.0.2`（指定: `^10.0.2`） | shadcn/ui のカレンダー UI |
| date-fns | `4.4.0`（指定: `^4.4.0`） | 日付フォーマットと日本語ロケール |
| `@radix-ui/react-popover` | `1.3.1`（指定: `^1.3.1`） | カレンダーのポップオーバー表示 |
| Lucide React | `1.75.0` | 物件や地図操作のアイコン |
| Oxlint | `1.94.0`（指定: `^1.90.0`） | 静的解析 |
| `@types/react` | `19.3.0`（指定: `^19.3.0`） | React の型定義 |
| `@types/react-dom` | `19.3.0`（指定: `^19.3.0`） | React DOM の型定義 |

型定義パッケージはあるが、TypeScript 本体や `tsconfig.json` はなく、アプリケーションは JavaScript / JSX で実装されている。

## ディレクトリ構成

```text
akiya/
├── .github/workflows/deploy.yml # GitHub Pages へのビルド・自動デプロイ設定
├── AGENTS.md             # 構成と開発時の基本情報
├── package.json          # 依存関係と npm scripts
├── package-lock.json     # npm のロックファイル（lockfileVersion: 3）
├── .node-version         # Node.js のバージョン指定
├── .oxlintrc.json        # Oxlint の設定
├── .gitignore            # node_modules、dist などの除外設定
├── components.json       # shadcn/ui の設定
├── jsconfig.json         # エディター向けの @/ エイリアス
├── vite.config.js        # React、Tailwind CSS、@/ エイリアスの設定
├── index.html            # HTML エントリーポイント
├── README.md             # アプリの概要と起動方法
└── src/
    ├── main.jsx          # React の起動処理
    ├── App.jsx           # 検索条件、物件一覧、地図の状態
    ├── index.css         # Tailwind CSS とテーマ変数
    ├── App.css           # 検索、一覧、地図、詳細・問い合わせのスタイル
    ├── assets/brand.svg  # ビルド時に埋め込むファビコン
    ├── assets/property-samples/ # 全物件共通の参考写真
    ├── components/
    │   ├── company-profile.jsx # 右側から開く企業情報パネル
    │   ├── property-map.jsx   # 地図、ピン、地図操作
    │   ├── property-filters.jsx # 物件の絞り込みフォーム
    │   ├── property-dialog.jsx  # 詳細、問い合わせ、完了画面
    │   ├── property-gallery.jsx # 詳細のサムネイルスライダー
    │   ├── property-floor-plan.jsx # 間取りタイプ別の参考図
    │   └── ui/                # shadcn/ui の Button、Badge、Calendar、Popover、DatePicker
    ├── data/properties.js     # サンプル物件、地域、検索・表示処理
    ├── data/company-profile.js # 企業情報と勤務地の住所・座標
    ├── data/commute.js        # 公共交通のサンプル経路と区間所要時間
    └── lib/utils.js           # UI のクラス名を結合する関数
```

## 起動と開発コマンド

Node.js を `.node-version` のバージョンに合わせ、プロジェクトルートで実行する。

```sh
npm ci
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm ci` | ロックファイルに基づいて依存関係をインストール |
| `npm run dev` | Vite の開発サーバーを起動 |
| `npm run build` | 配布用の単一ファイル `dist/index.html` を出力 |
| `npm run lint` | Oxlint を実行 |
| `npm run preview` | ビルド済みの `dist/` をローカルで確認 |

`npm run preview` の前に `npm run build` を実行する。テストフレームワークと `test` スクリプトは未設定。

## 実装と設定の要点

- `index.html` から `src/main.jsx` を読み込み、`createRoot` で `#root` に `App` を描画する。
- `src/main.jsx` では React の `StrictMode` を有効にしている。
- `src/App.jsx` が選択した物件を管理し、一覧と地図に反映する。スマートフォン幅では地図を一覧の上に表示する。
- `src/components/property-map.jsx` は国土地理院の淡色地図タイルと航空写真（全国最新写真）タイルをオンラインで読み込み、表示を切り替えられる。出典は地図上に表示する。
- `src/data/properties.js` の物件名、価格、座標はデモ用。座標はエリアの目安を示す。
- 問い合わせの入力内容は画面内で保持し、模擬送信後に内容を表示する。
- `vite.config.js` に React、Tailwind CSS、単一 HTML 出力のプラグインを設定し、`@/` を `src/` に割り当てる。
- `.oxlintrc.json` は `react` / `oxc` プラグインを使用し、`react/rules-of-hooks` をエラー、`react/only-export-components` を警告に設定している。定数のエクスポートは許可している。
- React Compiler は未設定。

## 変更時の基本方針

- 既存の JavaScript / JSX、ESM、shadcn/ui と Tailwind CSS の構成に合わせて実装する。
- 依存パッケージを変更する場合は npm を使用し、`package.json` と `package-lock.json` を整合させる。
- アプリケーションや設定を変更した場合は、`npm run lint` と `npm run build` で確認する。
- 技術スタック、起動方法、ディレクトリ構成が変わった場合は、このファイルも更新する。
