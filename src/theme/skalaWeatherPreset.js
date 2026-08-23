/* ============================================================================
 *  skalaWeatherPreset.js — PrimeVue 테마 프리셋
 *  ---------------------------------------------------------------------------
 *  Ch.9 §23 "실무에서는 라이브러리를 그대로 쓰지 않고, 그걸 기반으로
 *            우리 프로젝트만의 컴포넌트/테마를 만든다" 를 적용한 부분.
 *
 *  Aura 프리셋을 가져와서 primary 색만 apple.com 링크 블루(#0071e3) 계열로
 *  갈아끼우고, surface 를 무채색으로 낮춰서 사진·차트가 튀도록 만들었습니다.
 * ========================================================================== */
import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

const SkalaWeatherPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef7ff',
      100: '#d9edff',
      200: '#bce0ff',
      300: '#8ecdff',
      400: '#59b0ff',
      500: '#0071e3', // apple.com CTA 블루
      600: '#0066cc',
      700: '#0059b3',
      800: '#004a94',
      900: '#003d7a',
      950: '#00264d',
    },
    borderRadius: {
      none: '0',
      xs: '6px',
      sm: '8px',
      md: '12px',
      lg: '16px',
      xl: '20px',
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f5f5f7',
          100: '#ececee',
          200: '#d2d2d7',
          300: '#c7c7cc',
          400: '#aeaeb2',
          500: '#8e8e93',
          600: '#6e6e73',
          700: '#48484a',
          800: '#3a3a3c',
          900: '#1d1d1f',
          950: '#000000',
        },
        formField: {
          background: '#ffffff',
          borderColor: 'rgba(0, 0, 0, 0.16)',
        },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '#f5f5f7',
          100: '#d2d2d7',
          200: '#aeaeb2',
          300: '#8e8e93',
          400: '#6e6e73',
          500: '#48484a',
          600: '#3a3a3c',
          700: '#2c2c2e',
          800: '#1d1d1f',
          900: '#141416',
          950: '#000000',
        },
        formField: {
          background: '#1d1d1f',
          borderColor: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
  },
})

export default SkalaWeatherPreset
