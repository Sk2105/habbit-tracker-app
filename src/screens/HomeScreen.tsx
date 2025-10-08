import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ScrollView,
  StatusBar,
} from "react-native";
import AddHabitInput from "../components/AddHabitInput";
import HabitCard from "../components/HabitCard";
import { loadHabits, saveHabits } from "../utils/storage";
import { Habit } from "../utils/types";
import { useThemeContext } from "../context/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";
import dayjs from "dayjs";
import { SafeAreaView } from "react-native";

export default function HomeScreen() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState<Habit[]>([]);
  const { isDark } = useThemeContext();
  const colors = {
    bg: isDark ? "#121212" : "#f5f7fa",
    text: isDark ? "#fff" : "#222",
  };

  useEffect(() => {
    loadHabits().then(setHabits);
  }, []);

  const addHabit = () => {
    if (!habit.trim()) return;
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: habit,
      completedDays: [],
      streak: 0,
    };
    const updated = [...habits, newHabit];
    setHabits(updated);
    saveHabits(updated);
    setHabit("");
  };

  const toggleComplete = (id: string) => {
    const today = dayjs().format("YYYY-MM-DD");
    const updated = habits.map((h) =>
      h.id === id
        ? {
            ...h,
            completedDays: h.completedDays.includes(today)
              ? h.completedDays.filter((d) => d !== today)
              : [...h.completedDays, today],
          }
        : h
    );
    setHabits(updated);
    saveHabits(updated);
  };

  const deleteHabit = (id: string) => {
    const updated = habits.filter((h) => h.id !== id);
    setHabits(updated);
    saveHabits(updated);
  };

  return (
      <ScrollView
        style={[
          styles.container,
          { backgroundColor: isDark ? "#121212" : "#f5f7fa" },
        ]}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <StatusBar
          barStyle={isDark ? "light-content" : "dark-content"}
          backgroundColor={colors.bg}
        />
        <Text style={[styles.title, { color: colors.text }]}>
          📊 Habit Tracker
        </Text>
        <ThemeToggle />
        <AddHabitInput value={habit} onChangeText={setHabit} onAdd={addHabit} />

        {habits.length === 0 ? (
          <Text style={[styles.emptyText, { color: isDark ? "#bbb" : "#555" }]}>
            No habits yet — start one today!
          </Text>
        ) : (
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HabitCard
                habit={item}
                onToggleComplete={toggleComplete}
                onDelete={deleteHabit}
              />
            )}
          />
        )}
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  emptyText: { textAlign: "center", fontSize: 16, marginTop: 50 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },
});
