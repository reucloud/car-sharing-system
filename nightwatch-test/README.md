# Nightwatch.js テスト環境

カーシェアリングシステムの自動E2Eテスト環境

## 📁 ディレクトリ構成

```
nightwatch-test/
├── nightwatch.conf.js    # Nightwatch設定ファイル
├── package.json          # 依存パッケージ
├── tests/               # テストファイルを配置
│   └── sample.js        # サンプルテスト
└── tests_output/        # テスト結果（自動生成）
```

## 🚀 テスト実行手順

### 1. テストを実行
```bash
npm test
```

### 2. HTMLレポートを確認
```bash
open tests_output/nightwatch-html-report/index.html
```

## ✍️ 新しいテストの追加

`tests/` フォルダ内に新しいファイルを作成：

```javascript
// tests/login.js
module.exports = {
  'ログインテスト': function(browser) {
    browser
      .url('http://localhost:3000/login')
      .setValue('input[name="email"]', 'test@example.com')
      .setValue('input[name="password"]', 'password123')
      .click('button[type="submit"]')
      .assert.urlContains('/dashboard')
      .end();
  }
};
```

## 🔧 よく使うコマンド

```bash
# 特定の環境でテスト実行
npx nightwatch --env chrome

# 特定のテストファイルのみ実行
npx nightwatch tests/sample.js

# ヘッドレスモード（バックグラウンド実行）
# nightwatch.conf.js で '--headless' のコメントを外す
```

## 📚 参考リンク

- [Nightwatch.js 公式ドキュメント](https://nightwatchjs.org/)
- [API リファレンス](https://nightwatchjs.org/api/)
