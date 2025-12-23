# JusticeAccess App

JusticeAccess is a modern mobile application designed to democratize access to legal assistance. Built with React Native and Expo, it bridges the gap between individuals seeking legal help and the resources they need, featuring an AI legal assistant, a lawyer search directory, and an accessible legal rights guide.

## 📱 Features

### Core
- **Executive Dashboard**: A centralized hub for accessing all app features, with "Quick Actions" and personalized updates.
- **Biometric-Ready Authentication**: Secure login and registration flows with password visibility toggles and social login integration placeholders.
- **Modern UI/UX**: Built with NativeWind (Tailwind CSS) for a sleek, responsive, and accessible interface ("Executive Grade" design).

### Key Functionalities
1.  **AI Legal Assistant ("Legal Ally")**: 
    - A dedicated chat interface for instant legal information.
    - Features predefined context chips (e.g., Jurisdiction selection) and a polished chat UI.
2.  **Connect (Lawyer Search)**:
    - Empowering users to find legal representation.
    - Browsable directory of lawyers, legal clinics, and NGOs.
    - Detailed provider cards with ratings, availability, and specialty tags.
3.  **EasyLaws (Legal Guide)**:
    - A simplified, searchable guide to common legal rights (Housing, Employment, Police Interactions, etc.).
    - Categorized browsing for quick access to critical information.

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/) (SDK 52)
- **Styling**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS), `expo-linear-gradient`, & `expo-blur`
- **Navigation**: [React Navigation](https://reactnavigation.org/) (Stack & Bottom Tabs)
- **Icons**: `@expo/vector-icons` (MaterialIcons)
- **Animations**: `react-native-reanimated`
- **Components**: `react-native-safe-area-context`, `react-native-screens`

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (LTS version recommended)
- npm or yarn
- Expo Go app on your physical device (iOS/Android) OR an Emulator/Simulator installed on your computer.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory:
    ```bash
    cd JusticeAccessApp
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```
    *This will install all required packages listed in `package.json`.*

### Running the App

1.  **Start the development server**:
    ```bash
    npx expo start
    ```

2.  **Launch on Device/Emulator**:
    - **Physical Device**: Scan the QR code displayed in the terminal using the Expo Go app (Android) or Camera app (iOS).
    - **iOS Simulator**: Press `i` in the terminal.
    - **Android Emulator**: Press `a` in the terminal.

## 📂 Project Structure

```
JusticeAccessApp/
├── src/
│   ├── components/      # Reusable UI components
│   ├── navigation/      # Navigation configuration (RootNavigator, TabNavigator)
│   ├── screens/         # Feature screens (Dashboard, Chat, Search, etc.)
│   └── utils/           # Helper functions and constants
├── assets/              # Static images and fonts
├── global.css           # Global Tailwind CSS directives
├── tailwind.config.js   # Tailwind configuration
├── App.js               # Application entry point
└── package.json         # Dependencies and scripts
```

## 🤝 Contribution

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is proprietary software. All rights reserved.
