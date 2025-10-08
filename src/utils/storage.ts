import AsyncStorage from "@react-native-async-storage/async-storage";
import { Habit } from "./types";

const KEY = "chartHabits";

export const loadHabits = async (): Promise<Habit[]> => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading habits", e);
    return [];
  }
};

export const saveHabits = async (habits: Habit[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(habits));
  } catch (e) {
    console.error("Error saving habits", e);
  }
};
