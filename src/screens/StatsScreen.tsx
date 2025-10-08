import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { BarChart } from "react-native-chart-kit";
import dayjs from "dayjs";
import { useThemeContext } from "../context/ThemeContext";
import { loadHabits } from "../utils/storage";
import { Habit } from "../utils/types";

export default function StatsScreen() {
  const { isDark } = useThemeContext();
  const [habits, setHabits] = useState<Habit[]>([]);
  const theme = {
    bg: isDark ? "#121212" : "#f5f7fa",
    text: isDark ? "#fff" : "#222",
    subTitle: isDark ? "#d3d3d3" : "#212121",
  };
  useEffect(() => {
    loadHabits().then(setHabits);
  }, []);

  // Total completed days
  const totalCompletedDays = habits.reduce(
    (sum, habit) => sum + habit.completedDays.length,
    0
  );

  // Total possible days (last 30 days)
  const totalDays = habits.length * 30;
  const completionRate =
    totalDays > 0 ? (totalCompletedDays / totalDays) * 100 : 0;

  // Weekly chart data (last 7 days)
  const getWeeklyData = () => {
    const startOfWeek = dayjs().startOf("week");
    return Array.from({ length: 7 }).map((_, i) => {
      const day = startOfWeek.add(i, "day").format("YYYY-MM-DD");
      return habits.filter((h) => h.completedDays.includes(day)).length;
    });
  };

  // Monthly chart data (last 30 days)
  const getMonthlyData = () => {
    const startOfMonth = dayjs().subtract(29, "day");
    return Array.from({ length: 30 }).map((_, i) => {
      const day = startOfMonth.add(i, "day").format("YYYY-MM-DD");
      return habits.filter((h) => h.completedDays.includes(day)).length;
    });
  };

  // Top streaks
  const streaks = habits
    .map((h) => {
      let streak = 0;
      const today = dayjs();
      for (let i = 0; i < h.completedDays.length; i++) {
        if (
          h.completedDays.includes(
            today.subtract(i, "day").format("YYYY-MM-DD")
          )
        ) {
          streak++;
        } else {
          break;
        }
      }
      return { name: h.name, streak };
    })
    .sort((a, b) => b.streak - a.streak);

  const screenWidth = Dimensions.get("window").width - 40;

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 100 }}
      style={[styles.container, { backgroundColor: theme.bg }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          📊 Habit Statistics
        </Text>
      </View>

      {/* Overall Stats */}
      <View
        style={[
          styles.statsCard,
          { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
        ]}
      >
        <Text style={[styles.statTitle, { color: theme.text }]}>
          Total Habits
        </Text>
        <Text style={[styles.statValue, { color: theme.subTitle }]}>
          {habits.length}
        </Text>

        <Text style={[styles.statTitle, { color: theme.text }]}>
          Total Completed Days
        </Text>
        <Text style={[styles.statValue, { color: theme.subTitle }]}>
          {totalCompletedDays}
        </Text>

        <Text style={[styles.statTitle, { color: theme.text }]}>
          Overall Completion
        </Text>
        <Text style={[styles.statValue, { color: theme.subTitle }]}>
          {completionRate.toFixed(1)}%
        </Text>
      </View>

      {/* Streak Leaderboard */}
      <View
        style={[
          styles.streaksCard,
          { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
        ]}
      >
        <Text style={[styles.statTitle, { color: theme.text }]}>
          Top Streaks
        </Text>
        <View style={[styles.streaksList]}>
          {streaks.length === 0 ? (
            <Text style={{ color: theme.text }}>No streaks yet.</Text>
          ) : (
            streaks.map((s, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.streakItem,
                  {
                    backgroundColor: isDark ? "#1e1e1e" : "#fff",
                    borderRadius: 10,
                  },
                ]}
                onPress={() => console.log(s.name)}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text
                      style={[
                        styles.statText,
                        { color: theme.text, fontSize: 16, marginRight: 10 },
                      ]}
                    >
                      {i + 1}.
                    </Text>
                    <Text
                      style={[
                        styles.statText,
                        { color: theme.text, fontSize: 16, fontWeight: "bold" },
                      ]}
                    >
                      {s.name}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.statText,
                      { color: theme.text, fontSize: 16, marginLeft: 10 },
                    ]}
                  >
                    — 🔥 {s.streak} day(s)
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </View>

      {/* Weekly Chart */}
      <View
        style={[
          styles.chartCard,
          { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
        ]}
      >
        <Text style={[styles.statTitle, { color: theme.text }]}>
          Weekly Completion
        </Text>
        {habits.length > 0 && (
          <BarChart
            data={{
              labels: ["S", "M", "T", "W", "T", "F", "S"],
              datasets: [{ data: getWeeklyData() }],
            }}
            width={screenWidth}
            height={200}
            chartConfig={{
              backgroundGradientFrom: isDark ? "#1e1e1e" : "#f0fdf4",
              backgroundGradientTo: isDark ? "#1e1e1e" : "#f0fdf4",
              color: (opacity = 1) =>
                `rgba(${isDark ? "255,255,255" : "46,125,50"}, ${opacity})`,
              labelColor: () => (isDark ? "#ccc" : "#333"),
            }}
            fromZero
            style={{ borderRadius: 12, marginVertical: 10 }}
          />
        )}
      </View>

      {/* Monthly Chart */}
      <View
        style={[
          styles.chartCard,
          { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
        ]}
      >
        <Text style={[styles.statTitle, { color: theme.text }]}>
          Monthly Completion
        </Text>
        {habits.length > 0 && (
          <BarChart
            data={{
              labels: Array.from({ length: 30 }).map((_, i) =>
                i % 5 === 0 ? `${i + 1}` : ""
              ),
              datasets: [{ data: getMonthlyData() }],
            }}
            width={screenWidth}
            height={220}
            chartConfig={{
              backgroundGradientFrom: isDark ? "#1e1e1e" : "#f0fdf4",
              backgroundGradientTo: isDark ? "#1e1e1e" : "#f0fdf4",
              color: (opacity = 1) =>
                `rgba(${isDark ? "255,255,255" : "46,125,50"}, ${opacity})`,
              labelColor: () => (isDark ? "#ccc" : "#333"),
            }}
            fromZero
            style={{ borderRadius: 12, marginVertical: 10 }}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 15,
  },
  statsCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  streaksCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  streaksList: {
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  streakItem: {
    padding: 10,
    flex: 1,
    width: "100%",
    borderRadius: 10,
    justifyContent: "space-between",
    marginBottom: 10,
  },
  chartCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    overflow: "hidden",
  },
  statTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  statValue: { fontSize: 16, fontWeight: "500", marginBottom: 8 },
  statText: { fontSize: 16, fontWeight: "500", marginBottom: 8 },
});
