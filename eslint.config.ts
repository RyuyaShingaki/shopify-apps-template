import shopifyEslintPlugin from '@shopify/eslint-plugin';
import prettierConfig from 'eslint-config-prettier';

const config = [
  {
    ignores: [
      'node_modules/**',
      // スキル同梱のテンプレートファイルは lint 対象外
      '.claude/**',
      'build/**',
      '.react-router/**',
      '.wrangler/**',
      'drizzle/migrations/**',
      'worker-configuration.d.ts',
      // GraphQL Codegen の生成物
      'app/types/**',
    ],
  },
  ...shopifyEslintPlugin.configs.typescript,
  ...shopifyEslintPlugin.configs.react,
  {
    rules: {
      'no-console': 'error',
      // React 17+ の JSX transform を使うため React の import は不要。
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      // 単一ストア向けカスタムアプリで i18n を行わない前提のため、
      // ハードコードされた文言を許可する。
      '@shopify/jsx-no-hardcoded-content': 'off',
    },
  },
  {
    // 設定ファイルはライブラリが指定するキー名 (kebab-case / snake_case 等) を
    // そのまま使う必要があるため、命名規約チェックを外す。
    files: ['*.config.ts', '.graphqlrc.ts'],
    rules: {
      '@typescript-eslint/naming-convention': 'off',
    },
  },
  {
    // グローバル型の augmentation (Cloudflare.Env 等) には namespace 宣言が必要。
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-namespace': 'off',
    },
  },
  // フォーマットは Prettier に完全に委譲し、競合するルールを最後に無効化する。
  // shopifyEslintPlugin.configs.prettier は ESLint 内で Prettier を実行する
  // (eslint-plugin-prettier) 構成のため使わない。
  prettierConfig,
];

export default config;
