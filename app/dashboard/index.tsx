// app/dashboard/index.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getCoachData } from "../utils/coachData";
import { router } from "expo-router";

interface MealPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
}

interface DashboardData {
  wakeUpTime: string;
  mealPlan: MealPlan;
  nextRun: {
    time: string;
    distance: string;
  };
}

export default function DashboardScreen() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const coachInfo = await getCoachData();
        setData(coachInfo);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3182ce" />
        <Text style={styles.loadingText}>Loading your AI coach plan...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error || 'No data available'}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Your fitness overview</Text>

      {/* Wake-up Time */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Next Wake-up Time</Text>
        <Text style={styles.cardValue}>{data.wakeUpTime}</Text>
      </View>

      {/* Meal Plan */}
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/meal-plan",
            params: { mealPlan: JSON.stringify(data.mealPlan) },
          })
        }
      >
        <Text style={styles.cardTitle}>Today's Meal Plan</Text>
        <Text style={styles.meal}>🍳 Breakfast: {data.mealPlan.breakfast}</Text>
        <Text style={styles.meal}>🥗 Lunch: {data.mealPlan.lunch}</Text>
        <Text style={styles.meal}>🍽 Dinner: {data.mealPlan.dinner}</Text>
      </TouchableOpacity>

      {/* Next Run */}
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/run-plan",
            params: { runPlan: JSON.stringify(data.nextRun) },
          })
        }
      >
        <Text style={styles.cardTitle}>Next Run</Text>
        <Text style={styles.cardValue}>{data.nextRun.time}</Text>
        <Text style={styles.distance}>{data.nextRun.distance}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a365d",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#718096",
    marginBottom: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#2d3748",
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#3182ce",
  },
  cardSubValue: {
    fontSize: 16,
    color: "#4a5568",
  },
  meal: {
    fontSize: 16,
    color: "#4a5568",
    marginBottom: 4,
  },
  distance: {
    fontSize: 16,
    color: "#4a5568",
  },
});
