# プロジェクト構成

このファイルは、`akiya` の現在の構成と開発時の基本情報をまとめたものです。

## 概要

- React と Vite を使用したクライアントサイドの Web アプリケーション。
- 現在は Vite の React テンプレートをベースにした初期状態で、カウンターとドキュメントへのリンクを表示する。
- 言語は JavaScript / JSX、スタイルは通常の CSS を使用する。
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
| `@vitejs/plugin-react` | `6.3.0`（指定: `^6.1.2`） | Vite の React 対応 |
| Oxlint | `1.94.0`（指定: `^1.90.0`） | 静的解析 |
| `@types/react` | `19.3.0`（指定: `^19.3.0`） | React の型定義 |
| `@types/react-dom` | `19.3.0`（指定: `^19.3.0`） | React DOM の型定義 |

型定義パッケージはあるが、TypeScript 本体や `tsconfig.json` はなく、アプリケーションは JavaScript / JSX で実装されている。

## ディレクトリ構成

```text
akiya/
├── AGENTS.md             # 構成と開発時の基本情報
├── package.json          # 依存関係と npm scripts
├── package-lock.json     # npm のロックファイル（lockfileVersion: 3）
├── .node-version         # Node.js のバージョン指定
├── .oxlintrc.json        # Oxlint の設定
├── .gitignore            # node_modules、dist などの除外設定
├── vite.config.js        # Vite と React プラグインの設定
├── index.html            # HTML エントリーポイント
├── README.md             # Vite / React テンプレートの説明
├── public/
│   ├── favicon.svg       # ファビコン
│   └── icons.svg         # SVG アイコン
└── src/
    ├── main.jsx          # React の起動処理
    ├── App.jsx           # メインコンポーネント
    ├── index.css         # 全体のスタイル、色・フォントの CSS 変数
    ├── App.css           # メイン画面のスタイル
    └── assets/
        ├── hero.png
        ├── react.svg
        └── vite.svg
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
| `npm run build` | 本番用の静的ファイルを `dist/` に出力 |
| `npm run lint` | Oxlint を実行 |
| `npm run preview` | ビルド済みの `dist/` をローカルで確認 |

`npm run preview` の前に `npm run build` を実行する。テストフレームワークと `test` スクリプトは未設定。

## 実装と設定の要点

- `index.html` から `src/main.jsx` を読み込み、`createRoot` で `#root` に `App` を描画する。
- `src/main.jsx` では React の `StrictMode` を有効にしている。
- `src/App.jsx` は関数コンポーネントで、カウンターの状態を `useState` で管理する。
- `src/index.css` に全体のテーマを定義し、`prefers-color-scheme` によるダークモードに対応している。
- CSS ではネストとメディアクエリーを使用している。Tailwind CSS や CSS プリプロセッサーは未導入。
- `vite.config.js` は `react()` プラグインのみを設定している。エイリアス、開発サーバーのプロキシ、独自のビルド設定はない。
- `.oxlintrc.json` は `react` / `oxc` プラグインを使用し、`react/rules-of-hooks` をエラー、`react/only-export-components` を警告に設定している。定数のエクスポートは許可している。
- React Compiler は未設定。

## 変更時の基本方針

- 既存の JavaScript / JSX、ESM、通常の CSS の構成に合わせて実装する。
- 依存パッケージを変更する場合は npm を使用し、`package.json` と `package-lock.json` を整合させる。
- アプリケーションや設定を変更した場合は、`npm run lint` と `npm run build` で確認する。
- 技術スタック、起動方法、ディレクトリ構成が変わった場合は、このファイルも更新する。
