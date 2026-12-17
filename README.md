# maypromise

同期的な値、MaybePromise、MaybePromiseLike、Thenable を判定・型付けするための小さな TypeScript パッケージです。

## セットアップ

[mise](https://mise.jdx.dev/) をインストールし、リポジトリーのルートで次のコマンドを実行します。

```sh
mise install
pnpm install
pnpm exec playwright install --with-deps
```

Node.js は 22 系以上が必要です（開発では 24.24.0、pnpm は 12.29.0 を使用します）。

## 開発

```sh
mise run test:check     # フォーマット・lint・型チェック・Vitest のバージョン整合性・ライセンスを検証
mise test               # 静的検証と全テスト（Node.js / ブラウザー）を実行
mise run test:node      # Node.js 向けテスト
mise run test:browser   # ブラウザー向けテスト（Chromium / Firefox / WebKit）
mise run test:coverage  # Node.js とブラウザーのカバレッジを取得
mise check              # フォーマット・lint・型チェックを自動修正
mise build              # パッケージをビルド（dist/src に出力）
mise run verify:package # pack した tarball を publint と attw で検証
mise update             # 依存関係を更新
```

- 旧タスク名の `mise run test:server` と `mise run test:client` は、それぞれ `test:node` と `test:browser` のエイリアスとして引き続き利用できます。
- カバレッジは `coverage/node` と `coverage/browser` に分けて出力されます。
- ブラウザーテストは Playwright の Chromium・Firefox・WebKit の 3 ブラウザーで実行されます。
- フォーマット・lint・型チェックの設定は `.config/vite.root.config.ts`、テスト設定は `.config/vite.node.config.ts` と `.config/vite.browser.config.ts`、pack 設定は `.config/vite.config.ts` にあります。

## リリース

GitHub Actions の「リリース」ワークフローを手動で実行します。バージョンを指定すると、ビルド・パッケージ検証・タグ作成・GitHub Release 作成・npm 公開を行います。初回公開時には npm の trusted publishing の設定が必要です。
