import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useThemeContext();
  return (
    <View style={styles.container}>
      <Text style={{ color: isDark ? "#fff" : "#000", fontWeight: "bold" }}>
        {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </Text>
      <Switch value={isDark} onValueChange={toggleTheme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
});
