// app/run-tracker.tsx
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RunTracker() {
  const router = useRouter();
  const [isRunning, setIsRunning] = useState(false);
  const [distance, setDistance] = useState(0);
  const [time, setTime] = useState(0);
  const [pace, setPace] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const watchId = useRef<any>(null); // Works for both LocationSubscription and mock interval
  const timerRef = useRef<number | null>(null);
  const lastPosition = useRef<Location.LocationObject | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearInterval(timerRef.current);
      if (Platform.OS !== 'web') {
        watchId.current?.remove?.();
      } else if (watchId.current) {
        clearInterval(watchId.current);
      }
    };
  }, []);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const startRun = async () => {
    setErrorMsg(null);
    setDistance(0);
    setTime(0);
    setPace(0);

    // Start timer
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    if (Platform.OS !== 'web') {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        stopRun();
        return;
      }

      watchId.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (location) => {
          if (lastPosition.current) {
            const newDistance = calculateDistance(
              lastPosition.current.coords.latitude,
              lastPosition.current.coords.longitude,
              location.coords.latitude,
              location.coords.longitude
            );
            setDistance((prev) => {
              const total = prev + newDistance;
              setPace(time > 0 ? (time / 60) / (total / 1000) : 0);
              return total;
            });
          }
          lastPosition.current = location;
        }
      );
    } else {
      // Web: Simulated GPS updates
      let mockDistance = 0;
      watchId.current = setInterval(() => {
        mockDistance += 10; // 10 meters per second
        setDistance((prev) => {
          const total = prev + 10;
          setPace(time > 0 ? (time / 60) / (total / 1000) : 0);
          return total;
        });
      }, 1000);
    }

    setIsRunning(true);
  };

  const stopRun = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (Platform.OS !== 'web') {
      watchId.current?.remove?.();
    } else if (watchId.current) {
      clearInterval(watchId.current);
    }
    watchId.current = null;
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDistance = (meters: number) => (meters / 1000).toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.distance}>{formatDistance(distance)} km</Text>
      <Text style={styles.time}>{formatTime(time)}</Text>
      <Text style={styles.pace}>Pace: {pace.toFixed(2)} min/km</Text>
      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

      <TouchableOpacity
        style={[styles.button, isRunning ? styles.stopButton : styles.startButton]}
        onPress={isRunning ? stopRun : startRun}
      >
        <Text style={styles.buttonText}>{isRunning ? 'Stop Run' : 'Start Run'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa', padding: 20 },
  distance: { fontSize: 48, fontWeight: 'bold', marginBottom: 10 },
  time: { fontSize: 36, marginBottom: 10 },
  pace: { fontSize: 24, marginBottom: 30, color: '#666' },
  button: { paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25, width: 200, alignItems: 'center' },
  startButton: { backgroundColor: '#4CAF50' },
  stopButton: { backgroundColor: '#F44336' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  error: { color: 'red', marginBottom: 20 },
});
