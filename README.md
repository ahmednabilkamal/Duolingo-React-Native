# Duolingo App in React Native

React Native implementation of the Duolingo App.

This is a React Native implementation of a Duolingo App. The app features four exercise types (multiple choice, type answer, word bank, match pairs) with state management via Zustand, persistence with AsyncStorage, and internationalization using react-i18next and i18next.


## ⚡ Prerequisites
Make sure you have the following installed:
- Node.js (>= 18)
- npm or yarn
- React Native CLI no expo
- Xcode (for iOS) / Android Studio (for Android)
- CocoaPods for iOS

## How to Run

1. **Clone the Repository**
   ```bash
   git clone
   cd Duolingo

2. **Install Dependencies**
   ```bash
   npm install

4. **Install iOS Pods**
   ```bash
   cd ios/ pod install

5. **Run the apps**
   ```bash
   run android command: npx react-native run-android
   run ios command    : npx react-native run-ios


## Libraries
- React Navigation for app routing.
- 4 exercise types implemented: multiple choice, type answer, word bank, match pairs (drag and drop with GestureHandler).
- i18n: 'en' and 'es' (mock) using react-i18next and i18next.
- state management: Zustand persist with AsyncStorage.
- Animations: Reanimated for feedback and completion.
- Lesson JSON data in src/data/lesson.json.
- TypeScript used.
