# カーシェアリングシステム

## 📝 概要
カーシェアリングサービスを提供するWebアプリケーションシステムです。
ユーザーは車両の検索・予約・利用ができ、管理者は車両・予約の管理を行うことができます。

## ✨ 主な機能
- ユーザー認証（登録・ログイン・ログアウト）
- 車両検索・一覧表示
- 車両詳細情報の閲覧
- 予約管理（作成・確認・キャンセル）
- ユーザープロフィール管理
- 管理者向け車両・予約管理機能

## 🛠️ 技術スタック
### フロントエンド
- HTML5 / CSS3
- JavaScript (ES6+)

### バックエンド
- (記載予定)

### データベース
- (記載予定)

### テスト
- Nightwatch.js (E2Eテスト)
- ChromeDriver

## 📦 セットアップ

### 必要要件
- Node.js (v14以上推奨)
- npm または yarn
- Git

### インストール手順

1. リポジトリのクローン
```bash
git clone <repository-url>
cd 実装コード
```

2. 依存パッケージのインストール
```bash
# メインプロジェクト（今後追加される場合）
# npm install

# テスト用パッケージ
cd nightwatch-test
npm install
```

3. 環境変数の設定（必要に応じて）
```bash
cp .env.example .env
# .envファイルを編集して必要な環境変数を設定
```

## 🚀 使い方

### アプリケーションの起動
```bash
# 開発サーバーの起動（コマンドは実装に応じて更新）
npm start
```

### テストの実行
```bash
cd nightwatch-test
npm test
```

## 📁 プロジェクト構造
```
.
├── README.md                 # プロジェクトドキュメント
├── src/                      # ソースコード
├── nightwatch-test/          # E2Eテスト
│   ├── tests/               # テストファイル
│   ├── nightwatch.conf.js   # Nightwatch設定
│   └── package.json         # テスト用依存関係
└── .gitignore               # Git除外設定
```

## 🧪 テストについて
このプロジェクトではNightwatch.jsを使用したE2Eテストを実装しています。

テストの実行方法:
```bash
cd nightwatch-test
npm test
```

テスト結果は `nightwatch-test/tests_output/` に出力されます（Gitには含まれません）。

## 🤝 コントリビューション
プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📄 ライセンス
(ライセンス情報を記載)

## 👤 作成者
(作成者情報を記載)

## 📮 お問い合わせ
(連絡先情報を記載)
