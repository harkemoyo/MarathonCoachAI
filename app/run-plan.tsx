import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text } from "react-native";
import { getRunPlanDetails } from "./utils/coachData";

export default function RunPlanScreen() {
  const { runPlan } = useLocalSearchParams();
  const parsedRunPlan = runPlan ? JSON.parse(runPlan as string) : null;
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (parsedRunPlan) {
      getRunPlanDetails(parsedRunPlan).then((res) => {
        setDetails(res);
        setLoading(false);
      });
    }
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Run Plan Details</Text>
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
