import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text } from "react-native";
import { getMealPlanDetails } from "./utils/coachData";

export default function MealPlanScreen() {
  const { mealPlan } = useLocalSearchParams();
  const parsedMealPlan = mealPlan ? JSON.parse(mealPlan as string) : null;
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (parsedMealPlan) {
      getMealPlanDetails(parsedMealPlan).then((res) => {
        setDetails(res);
        setLoading(false);
      });
    }
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Meal Plan Details</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#3182ce" />
      ) : (
        <Text style={styles.text}>{details}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f7fa" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  text: { fontSize: 16, color: "#4a5568", lineHeight: 22 },
});
