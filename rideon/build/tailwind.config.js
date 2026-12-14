/** RideOn Korea — Tailwind 정적 CSS 빌드 설정 (v3)
 *
 *  index.html 의 `<style id="tw-static">` 안 CSS는 이 설정으로 생성한다.
 *  화면에 Tailwind 유틸리티 클래스를 새로 추가했다면 반드시 재빌드해야 스타일이 적용된다.
 *  CLAUDE.md / README 참고: rebuild 방법은 같은 폴더의 README.md 참조.
 */
module.exports = {
  darkMode: 'class',
  content: ['../index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      colors: {
        oled: '#000000',
        surface: '#0B0F17',
        card: '#111827',
      },
    },
  },
  plugins: [],
};
