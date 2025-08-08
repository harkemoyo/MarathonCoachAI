// app/run-tracker.tsx
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';

export default function RunTracker() {
  const router = useRouter();
  const [isRunning, setIsRunning] = useState(false);
  const [distance, setDistance] = useState(0);
  const [time, setTime] = useState(0);
  const [pace, setPace] = useState(0);

  // Simulated timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
        // Simulate distance increase (remove in real implementation)
        setDistance(prev => prev + (Math.random() * 5));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleRun = () => {
    setIsRunning(!isRunning);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Run Tracker</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{distance.toFixed(2)}</Text>
          <Text style={styles.statLabel}>km</Text>
        </View>
        
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{formatTime(time)}</Text>
          <Text style={styles.statLabel}>Time</Text>
        </View>
        
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{pace.toFixed(1)}</Text>
          <Text style={styles.statLabel}>min/km</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.actionButton, isRunning && styles.stopButton]}
        onPress={toggleRun}
      >
        <Text style={styles.actionButtonText}>
          {isRunning ? 'Stop' : 'Start Run'}
        </Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.coachTip}>
          {isRunning 
            ? "Keep going! You're doing great!" 
            : "Ready to start your training?"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a365d',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 20,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
    padding: 15,
    backgroundColor: 'white',
    marginHorizontal: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  statLabel: {
    fontSize: 14,
    color: '#718096',
    marginTop: 4,
  },
  actionButton: {
    backgroundColor: '#3182ce',
    padding: 20,
    borderRadius: 50,
    margin: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  stopButton: {
    backgroundColor: '#e53e3e',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  coachTip: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});