import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import dayjs from "dayjs";
import { Habit } from "../utils/types";
import { useThemeContext } from "../context/ThemeContext";

type Props = {
  habit: Habit;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function HabitCard({ habit, onToggleComplete, onDelete }: Props) {
  const { isDark } = useThemeContext();
  const screenWidth = Dimensions.get("window").width - 50;
  const today = dayjs().format("YYYY-MM-DD");
  const doneToday = habit.completedDays.includes(today);

  const getWeeklyData = () => {
    const startOfWeek = dayjs().startOf("week");
    return Array.from({ length: 7 }).map((_, i) => {
      const day = startOfWeek.add(i, "day");
      return habit.completedDays.includes(day.format("YYYY-MM-DD")) ? 1 : 0;
    });
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
      ]}
    >
      <Text style={[styles.name, { color: isDark ? "#fff" : "#333" }]}>
        {habit.name}
      </Text>

      <BarChart
        data={{
          labels: ["S", "M", "T", "W", "T", "F", "S"],
          datasets: [{ data: getWeeklyData() }],
        }}
        width={screenWidth}
        height={160}
        yAxisLabel=""
        yAxisSuffix=""
        chartConfig={{
          backgroundGradientFrom: isDark ? "#1e1e1e" : "#f0fdf4",
          backgroundGradientTo: isDark ? "#1e1e1e" : "#f0fdf4",
          color: (opacity = 1) =>
            `rgba(${isDark ? "255,255,255" : "46,125,50"}, ${opacity})`,
          labelColor: () => (isDark ? "#ccc" : "#333"),
        }}
        fromZero
        style={{ borderRadius: 10, marginVertical: 10 }}
        showValuesOnTopOfBars
      />

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[
            styles.doneButton,
            { backgroundColor: doneToday ? "#2e7d32" : "#81c784" },
          ]}
          onPress={() => onToggleComplete(habit.id)}
        >
          <Text style={styles.buttonText}>{doneToday ? "Undone" : "Mark Done"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(habit.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 10, padding: 15, marginBottom: 20, elevation: 3 },
  name: { fontSize: 18, fontWeight: "bold" },
  buttons: { flexDirection: "row", justifyContent: "flex-end", gap: 10 },
  doneButton: { padding: 8, borderRadius: 8 },
  deleteButton: { backgroundColor: "#f44336", padding: 8, borderRadius: 8 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
