# 🚀 SleepSporter 설치 및 실행 가이드

이 가이드는 SleepSporter 앱을 처음 설치하고 실행하는 방법을 단계별로 안내합니다.

## 📋 시작하기 전에

### 시스템 요구사항

- **macOS** (iOS 개발용) 또는 **Windows/Linux** (Android 개발용)
- **Node.js** 16 이상
- **npm** 또는 **yarn**

### 확인 방법

터미널에서 다음 명령어를 실행하여 설치 여부를 확인하세요:

```bash
node --version
npm --version
```

Node.js가 설치되어 있지 않다면 [nodejs.org](https://nodejs.org/)에서 다운로드하세요.

## 📥 1단계: 프로젝트 설정

### 프로젝트 폴더로 이동

```bash
cd /Users/kimboseong/Coding/SleepSporter
```

### 의존성 패키지 설치

```bash
npm install
```

설치가 완료될 때까지 기다립니다 (약 2-3분 소요).

## 🎮 2단계: Expo 개발 환경 설정

### Expo CLI 설치 (선택사항)

전역으로 Expo CLI를 설치하려면:

```bash
npm install -g expo-cli
```

> **참고**: 프로젝트 내부에 이미 Expo가 포함되어 있으므로 전역 설치는 선택사항입니다.

## 📱 3단계: 실행 방법 선택

### 방법 A: 실제 디바이스에서 테스트 (권장)

실제 디바이스에서 테스트하면 알림 기능을 완전히 테스트할 수 있습니다.

#### 1. Expo Go 앱 설치

- **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

#### 2. 개발 서버 시작

```bash
npm start
```

또는

```bash
expo start
```

#### 3. QR 코드 스캔

- **iOS**: 카메라 앱으로 QR 코드를 스캔합니다
- **Android**: Expo Go 앱 내에서 QR 코드를 스캔합니다

> **중요**: 컴퓨터와 휴대폰이 같은 WiFi 네트워크에 연결되어 있어야 합니다.

### 방법 B: iOS 시뮬레이터 (Mac만 가능)

#### 1. Xcode 설치

- Mac App Store에서 Xcode를 설치합니다
- Xcode를 실행하여 추가 구성요소를 설치합니다

#### 2. 시뮬레이터 실행

```bash
npm run ios
```

또는 개발 서버 실행 후 터미널에서 `i` 키를 누릅니다.

### 방법 C: Android 에뮬레이터

#### 1. Android Studio 설치

- [developer.android.com](https://developer.android.com/studio)에서 다운로드
- Android Studio 설치 후 AVD Manager에서 가상 디바이스 생성

#### 2. 에뮬레이터 실행

```bash
npm run android
```

또는 개발 서버 실행 후 터미널에서 `a` 키를 누릅니다.

## 🔔 4단계: 알림 권한 설정

앱을 처음 실행하면 알림 권한을 요청합니다.

1. **"알림 허용"** 또는 **"Allow"** 버튼을 누릅니다
2. 권한을 거부한 경우:
   - **iOS**: 설정 > SleepSporter > 알림 > 활성화
   - **Android**: 설정 > 앱 > SleepSporter > 알림 > 활성화

## ✅ 5단계: 앱 테스트

### 기본 기능 테스트

1. **타이머 선택**
   - 30분을 선택합니다 (빠른 테스트를 위해)

2. **시작하기**
   - "시작하기" 버튼을 누릅니다
   - 카운트다운이 시작되는지 확인합니다

3. **알림 테스트**
   - 30분을 기다리거나, 테스트를 위해 코드를 수정할 수 있습니다
   - `App.tsx`에서 타이머 시간을 1분으로 변경:
   
   ```typescript
   // 테스트용으로 시간 단축
   const TIMER_OPTIONS = [
     { label: '1분 (테스트)', minutes: 1 },
     { label: '30분', minutes: 30 },
     // ...
   ];
   ```

4. **알림 응답 테스트**
   - 알림이 오면 터치하여 응답합니다
   - 타이머가 리셋되는지 확인합니다

5. **무응답 테스트**
   - 알림을 무시합니다
   - 30초 후 화면 잠금 알림이 표시되는지 확인합니다

## 🐛 문제 해결

### 문제: 앱이 시작되지 않음

**해결책**:
```bash
# 캐시 삭제
rm -rf node_modules
npm install

# Expo 캐시 삭제
expo start -c
```

### 문제: QR 코드 스캔이 작동하지 않음

**해결책**:
- 컴퓨터와 휴대폰이 같은 WiFi에 연결되어 있는지 확인
- 방화벽이 19000, 19001 포트를 차단하지 않는지 확인
- 터널 모드로 실행: `expo start --tunnel` (느릴 수 있음)

### 문제: 알림이 오지 않음

**해결책**:
- 알림 권한이 허용되어 있는지 확인
- 디바이스 설정에서 "방해금지 모드"가 꺼져 있는지 확인
- 실제 디바이스에서 테스트 (시뮬레이터/에뮬레이터는 알림이 제한적)

### 문제: "Unable to resolve module" 오류

**해결책**:
```bash
# Metro bundler 재시작
expo start -c

# 또는 완전히 초기화
watchman watch-del-all
rm -rf node_modules
npm install
expo start -c
```

## 📊 개발 도구

### Metro Bundler 웹 인터페이스

`expo start`를 실행하면 브라우저에서 자동으로 열립니다:
- 디바이스 로그 확인
- 성능 모니터링
- 다양한 실행 옵션

### React Native Debugger

더 강력한 디버깅을 위해:
1. [React Native Debugger](https://github.com/jhen0409/react-native-debugger) 설치
2. 앱에서 개발자 메뉴 열기 (디바이스를 흔들거나 Cmd+D/Ctrl+D)
3. "Debug Remote JS" 선택

## 🔥 빠른 시작 (요약)

```bash
# 1. 프로젝트로 이동
cd /Users/kimboseong/Coding/SleepSporter

# 2. 패키지 설치
npm install

# 3. 앱 실행
npm start

# 4. 디바이스에서 Expo Go로 QR 코드 스캔
```

## 📞 추가 도움이 필요하신가요?

- [Expo 공식 문서](https://docs.expo.dev/)
- [React Native 공식 문서](https://reactnative.dev/)
- GitHub Issues에 문제 등록

## 🎉 성공!

모든 단계를 완료했다면 SleepSporter 앱이 정상적으로 작동할 것입니다!

앱을 즐기시고, 숙면에 도움이 되기를 바랍니다! 😴✨

