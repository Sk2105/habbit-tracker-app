import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
};

export default function AddHabitInput({ value, onChangeText, onAdd }: Props) {
  const { isDark } = useThemeContext();
  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: isDark ? "#333" : "#fff", color: isDark ? "#fff" : "#000" },
        ]}
        placeholder="Enter a new habit..."
        placeholderTextColor={isDark ? "#999" : "#666"}
        value={value}
        onChangeText={onChangeText}
      />
      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    borderColor: "#aaa",
  },
  addButton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 16,
    justifyContent: "center",
    marginLeft: 10,
    borderRadius: 10,
  },
  addText: { color: "#fff", fontWeight: "bold" },
});
