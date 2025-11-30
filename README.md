# Gemini Native App

Gemini를 네이티브 데스크톱 앱으로 사용할 수 있는 Electron 기반 애플리케이션입니다.

## 설치 방법

1. 의존성 설치:
```bash
npm install
```

2. 앱 실행:
```bash
npm start
```

## 아이콘 설정 (선택사항)

작업 표시줄에 Gemini 로고를 표시하려면:

1. Gemini 로고 이미지를 다운로드 (PNG 형식)
2. https://convertio.co/kr/png-ico/ 같은 사이트에서 ICO 형식으로 변환
3. 프로젝트 폴더에 `icon.ico` 파일로 저장

아이콘이 없어도 앱은 정상적으로 작동합니다.

## 빌드 (설치 파일 생성)

```bash
npm run build
```

빌드 완료 후 `dist` 폴더에 설치 파일이 생성됩니다.

## 기능

- Gemini 웹사이트를 전용 창에서 실행
- 작업 표시줄에 독립된 아이콘으로 표시
- 세션 유지 (로그인 상태 저장)
- 외부 링크는 기본 브라우저에서 열기
