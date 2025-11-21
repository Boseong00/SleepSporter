import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  Alert,
  ScrollView,
  Dimensions
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 알림 핸들러 설정
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const TIMER_OPTIONS = [
  { label: '1분', minutes: 1 },
  { label: '30분', minutes: 30 },
  { label: '1시간', minutes: 60 },
  { label: '1시간 30분', minutes: 90 },
  { label: '2시간', minutes: 120 },
  { label: '2시간 30분', minutes: 150 },
  { label: '3시간', minutes: 180 },
];

export default function App() {
  const [selectedTimer, setSelectedTimer] = useState<number>(30);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [remainingTime, setRemainingTime] = useState<number>(0);
  const [expoPushToken, setExpoPushToken] = useState<string>('');
  const notificationListener = useRef<any>();
  const responseListener = useRef<any>();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const notificationIdRef = useRef<string | null>(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then(token => {
      if (token) setExpoPushToken(token);
    });

    // 알림 수신 리스너
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('알림 수신:', notification);
    });

    // 알림 응답 리스너
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('알림 응답:', response);
      // 사용자가 알림에 응답했으므로 타이머 리셋
      if (isActive) {
        resetTimer();
      }
    });

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(notificationListener.current);
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  // 남은 시간 카운트다운
  useEffect(() => {
    if (isActive && remainingTime > 0) {
      timerRef.current = setInterval(() => {
        setRemainingTime(prev => {
          if (prev <= 1) {
            // 시간 종료 - 알림 전송
            sendSleepCheckNotification();
            return selectedTimer * 60; // 타이머 리셋
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive, remainingTime]);

  const registerForPushNotificationsAsync = async () => {
    let token;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        Alert.alert('알림 권한 필요', '알림 권한이 없으면 앱이 제대로 작동하지 않습니다.');
        return;
      }
    }

    return token;
  };

  const sendSleepCheckNotification = async () => {
    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: '😴 잠들어 계신가요?',
          body: '깨어계시다면 이 알림을 터치해주세요. 응답이 없으면 화면이 잠깁니다.',
          sound: true,
          priority: Notifications.AndroidNotificationPriority.MAX,
          categoryIdentifier: 'sleepCheck',
        },
        trigger: null, // 즉시 발송
      });

      notificationIdRef.current = id;

      // 30초 후 응답이 없으면 화면 잠금 시뮬레이션
      setTimeout(() => {
        checkForResponse();
      }, 30000); // 30초 대기
    } catch (error) {
      console.error('알림 전송 실패:', error);
    }
  };

  const checkForResponse = async () => {
    // 실제 앱에서는 여기서 화면 잠금을 실행
    // React Native에서는 직접적인 화면 잠금이 제한적이므로
    // 네이티브 모듈을 통해 구현해야 합니다
    Alert.alert(
      '수면 감지',
      '응답이 없어 수면 상태로 판단됩니다. 화면을 잠급니다.',
      [
        {
          text: '확인',
          onPress: () => {
            stopTimer();
            // 여기서 네이티브 모듈을 통해 화면 잠금 실행
            // 또는 앱 최소화 등의 동작 수행
          }
        }
      ]
    );
  };

  const startTimer = () => {
    setIsActive(true);
    setRemainingTime(selectedTimer * 60);
  };

  const stopTimer = () => {
    setIsActive(false);
    setRemainingTime(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    // 예약된 알림 취소
    if (notificationIdRef.current) {
      Notifications.cancelScheduledNotificationAsync(notificationIdRef.current);
    }
  };

  const resetTimer = () => {
    setRemainingTime(selectedTimer * 60);
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <Text style={styles.title}>😴 SleepSporter</Text>
        <Text style={styles.subtitle}>수면 중 배터리 낭비 방지</Text>
      </View>

      {!isActive ? (
        <ScrollView style={styles.timerSelection} contentContainerStyle={styles.timerScrollContent}>
          <Text style={styles.sectionTitle}>알림 간격 선택</Text>
          {TIMER_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.minutes}
              style={[
                styles.timerOption,
                selectedTimer === option.minutes && styles.timerOptionSelected
              ]}
              onPress={() => setSelectedTimer(option.minutes)}
            >
              <Text style={[
                styles.timerOptionText,
                selectedTimer === option.minutes && styles.timerOptionTextSelected
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.activeTimer}>
          <Text style={styles.nextAlarmText}>다음 알림까지</Text>
          <Text style={styles.timerDisplay}>{formatTime(remainingTime)}</Text>
          <Text style={styles.timerInfo}>
            {selectedTimer}분마다 수면 확인 알림이 전송됩니다
          </Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        {!isActive ? (
          <TouchableOpacity style={styles.startButton} onPress={startTimer}>
            <Text style={styles.startButtonText}>시작하기</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.stopButton} onPress={stopTimer}>
            <Text style={styles.stopButtonText}>중지하기</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>💡 사용 방법</Text>
        <Text style={styles.infoText}>
          1. 원하는 알림 간격을 선택하세요{'\n'}
          2. 시작 버튼을 누르세요{'\n'}
          3. 설정한 시간마다 알림이 전송됩니다{'\n'}
          4. 알림에 응답하지 않으면 수면 상태로 판단됩니다
        </Text>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  timerSelection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  timerScrollContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  timerOption: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  timerOptionSelected: {
    borderColor: '#3498db',
    backgroundColor: '#ebf5fb',
  },
  timerOptionText: {
    fontSize: 18,
    color: '#2c3e50',
    fontWeight: '500',
  },
  timerOptionTextSelected: {
    color: '#3498db',
    fontWeight: '700',
  },
  activeTimer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  nextAlarmText: {
    fontSize: 20,
    color: '#7f8c8d',
    marginBottom: 20,
  },
  timerDisplay: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 20,
  },
  timerInfo: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#3498db',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  stopButton: {
    backgroundColor: '#e74c3c',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  stopButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 22,
  },
});

