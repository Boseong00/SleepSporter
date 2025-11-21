# 😴 SleepSporter

수면 중 휴대폰 배터리 낭비를 방지하는 모바일 애플리케이션입니다.

## 📱 주요 기능

- ⏰ **맞춤형 타이머**: 30분부터 3시간까지 30분 단위로 설정 가능
- 🔔 **자동 알림**: 설정한 시간마다 수면 확인 알림 발송
- 🛡️ **스마트 감지**: 알림에 응답이 없으면 수면 상태로 판단
- 🔒 **자동 화면 잠금**: 수면 감지 시 배터리 절약을 위한 자동 화면 잠금

## 🚀 시작하기

### 필수 요구사항

- Node.js (v16 이상)
- npm 또는 yarn
- Expo CLI
- iOS Simulator (Mac) 또는 Android Emulator
- 실제 디바이스 (권장)

### 설치 방법

1. **의존성 패키지 설치**

```bash
npm install
```

또는

```bash
yarn install
```

2. **Expo 앱 다운로드** (실제 디바이스에서 테스트하는 경우)

- iOS: [App Store에서 Expo Go 다운로드](https://apps.apple.com/app/expo-go/id982107779)
- Android: [Google Play에서 Expo Go 다운로드](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 실행 방법

1. **개발 서버 시작**

```bash
npm start
```

또는

```bash
expo start
```

2. **앱 실행**

- **iOS**: `i` 키를 누르거나 `npm run ios`
- **Android**: `a` 키를 누르거나 `npm run android`
- **실제 디바이스**: Expo Go 앱으로 QR 코드 스캔

## 📖 사용 방법

1. **알림 간격 선택**
   - 앱 실행 후 원하는 알림 간격을 선택합니다 (30분 ~ 3시간)

2. **타이머 시작**
   - "시작하기" 버튼을 눌러 타이머를 활성화합니다

3. **알림 확인**
   - 설정한 시간마다 "잠들어 계신가요?" 알림이 전송됩니다
   - 깨어있다면 알림을 터치하여 응답합니다

4. **자동 화면 잠금**
   - 30초 이내에 알림에 응답하지 않으면 수면 상태로 판단됩니다
   - 자동으로 화면 잠금이 실행됩니다

## 🔧 기술 스택

- **React Native**: 크로스 플랫폼 모바일 앱 개발
- **Expo**: 빠른 개발과 배포
- **TypeScript**: 타입 안정성
- **Expo Notifications**: 푸시 알림 시스템
- **AsyncStorage**: 로컬 데이터 저장

## 📂 프로젝트 구조

```
SleepSporter/
├── App.tsx              # 메인 앱 파일
├── app.json             # Expo 설정
├── package.json         # 프로젝트 의존성
├── tsconfig.json        # TypeScript 설정
├── babel.config.js      # Babel 설정
└── assets/              # 이미지 및 리소스
```

## ⚙️ 주요 설정

### 알림 권한

앱이 제대로 작동하려면 알림 권한이 필요합니다:

- **iOS**: 앱 첫 실행 시 자동으로 권한 요청
- **Android**: 앱 첫 실행 시 자동으로 권한 요청

### 백그라운드 실행

- iOS: 백그라운드 알림 모드 활성화 (이미 설정됨)
- Android: 정확한 알람 스케줄링 권한 (이미 설정됨)

## 🔐 권한 설정

### iOS (info.plist)
- `UIBackgroundModes`: 백그라운드 알림

### Android (AndroidManifest.xml)
- `RECEIVE_BOOT_COMPLETED`: 기기 재시작 후 알림 복구
- `VIBRATE`: 알림 진동
- `WAKE_LOCK`: 화면 꺼진 상태에서 알림
- `SCHEDULE_EXACT_ALARM`: 정확한 시간에 알림

## 📝 제한 사항

1. **화면 잠금 기능**: React Native의 보안 제약으로 인해 직접적인 화면 잠금이 제한적입니다. 프로덕션 버전에서는 네이티브 모듈을 통해 구현해야 합니다.

2. **백그라운드 제한**: iOS와 Android의 배터리 최적화 정책으로 인해 백그라운드에서의 정확한 타이머 작동이 제한될 수 있습니다.

3. **알림 응답 감지**: 현재는 알림을 터치했을 때만 응답으로 처리됩니다.

## 🚀 프로덕션 배포

프로덕션 버전을 빌드하려면:

```bash
# iOS
expo build:ios

# Android
expo build:android
```

또는 EAS Build 사용:

```bash
eas build --platform ios
eas build --platform android
```

## 🛠️ 향후 개선 사항

- [ ] 네이티브 모듈을 통한 실제 화면 잠금 구현
- [ ] 사용 통계 및 수면 패턴 분석
- [ ] 알림 사운드 커스터마이징
- [ ] 위젯 지원
- [ ] 다크 모드 지원
- [ ] 알림 응답 방식 다양화 (스와이프, 버튼 등)

## 📄 라이센스

MIT License

## 👤 작성자

SleepSporter Team

## 🤝 기여하기

이슈와 풀 리퀘스트는 언제나 환영합니다!

## 📮 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 이슈를 등록해주세요.

