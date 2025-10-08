# 📱 Habit Tracker App (React Native + TypeScript)

A beautiful and minimal **Habit Tracker** built with **React Native**, **TypeScript**, and **React Navigation**.
Track your daily habits, visualize weekly progress with charts, and switch seamlessly between **light** 🌞 and **dark** 🌙 mode.

---
## 🖼️ Screenshots

<div style="display: flex; flex-wrap: wrap;">
<img src="screenshots/1.jpeg" width="250px" height="600px">
<img src="screenshots/2.jpeg" width="250px" height="600px">
<img src="screenshots/3.jpeg" width="250px" height="600px">
<img src="screenshots/4.jpeg" width="250px" height="600px">
</div>


## 🚀 Features

- ✅ **Add / Delete Habits** — Easily create and manage your daily habits
- ✅ **Mark as Completed** — Track daily progress with one tap
- ✅ **Weekly Progress Charts** — See your performance at a glance
- ✅ **Dark & Light Mode** — Toggle themes dynamically
- ✅ **Persistent Storage** — Habits are saved locally with `AsyncStorage`
- ✅ **Navigation** — Smooth tab navigation (Home / Stats)
- ✅ **Clean Architecture** — Modular TypeScript structure


---

## 🏗️ Project Structure

```
HabitTrackerApp/
│
├── App.tsx
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── components/
│   │   ├── AddHabitInput.tsx
│   │   ├── HabitCard.tsx
│   │   └── ThemeToggle.tsx
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   └── StatsScreen.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── types/
│   │   └── Habit.ts
│   └── utils/
│       └── storage.ts
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/sk2105/habit-tracker-app.git
cd habit-tracker-app
```

### 2️⃣ Install dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Install additional libraries

```bash
npm install @react-navigation/native @react-navigation/bottom-tabs
npm install react-native-chart-kit react-native-svg
npm install @react-native-async-storage/async-storage
npm install dayjs
npm install @expo/vector-icons
npm install react-native-safe-area-context react-native-screens
```

> If using **Expo**, most of these dependencies come pre-bundled.

### 4️⃣ Run the app

```bash
npm start
# or
expo start
```

---

## 🧠 Technologies Used

| Tech                       | Purpose                        |
| -------------------------- | ------------------------------ |
| **React Native**           | UI Framework                   |
| **TypeScript**             | Strong typing and cleaner code |
| **React Navigation**       | Screen and tab navigation      |
| **AsyncStorage**           | Persistent local data          |
| **Day.js**                 | Date handling                  |
| **react-native-chart-kit** | Weekly habit progress charts   |
| **Context API**            | Theme (Dark/Light) management  |

---

## 🎨 Light & Dark Mode

| Light Mode             | Dark Mode                  |
| ---------------------- | -------------------------- |
| 🌞 Clean and bright UI | 🌙 Eye-friendly dark theme |

---

## 📊 Screens Overview

### 🏠 Home Screen

* Add, view, and delete habits
* Mark daily completion
* See weekly bar chart for each habit

### 📈 Stats Screen

* View summarized analytics (placeholder for future updates)

---

## 🧭 Navigation Flow

```
Bottom Tabs:
 ├── Home 🏠
 └── Stats 📊
```

---

## 💾 Data Persistence

All data is stored locally using `AsyncStorage`.
Each habit includes:

```ts
{
  id: string;
  name: string;
  completedDays: string[]; // ["2025-10-08", "2025-10-09"]
}
```

---

## 🌙 Theming System

Dark / Light mode is handled globally via a custom `ThemeContext`.
You can easily extend it for:

* Custom accent colors
* Font scaling
* Accessibility support

---






