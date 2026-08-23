import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,js,mjs,jsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  // ⚠️ 커스텀 규칙은 반드시 추천 규칙(js.configs.recommended / pluginVue) "아래"에 둔다.
  //    위에 두면 추천 규칙이 커스텀 규칙을 덮어써서 무효화된다.
  {
    name: 'app/custom-rules',
    rules: {
      eqeqeq: ['error', 'always'], // Code Challenge ① : == 금지, === 강제
      'no-unused-vars': 'warn', // 미사용 변수는 경고로 낮춤 (개발 편의)
      'no-console': 'off', // 학습용이라 console.log 허용
      'vue/multi-word-component-names': 'off', // 한 단어 컴포넌트명 허용
    },
  },

  skipFormatting,
])
