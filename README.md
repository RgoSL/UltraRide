
<div align="center">
  <img src="./assets/icon.png" alt="UltraRide Logo" width="160px">
 
# UltraRide
 
> Track your walks on mobile and monitor your progress in the browser.
 
<br>
 
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
 
</div>
 
<br>
 
## 💡 Overview
 
UltraRide is a cross-platform walking tracker built as a single project for two platforms. On **mobile**, you can start a walk, track your route on a map along with your time and pace, and receive audio cues at set distance intervals plus haptic feedback upon reaching your goal. On the **web**, you can browse your history and view progress charts.
 
> There is no dedicated backend server: authentication relies on an online auth service provided by our professor, and walk records are stored locally on the device.
 
<br>
 
## ⚙️ Key Features
 
- **Sign in & Sign up:** Username and password authentication, with session state managed by the auth service.
- **Active walk (mobile):** Live GPS tracking, stopwatch, real-time map, and kilometer-based distance goals.
- **In-walk alerts:** Audio cues at customizable distance intervals and device vibration when reaching your target.
- **Summary & saving:** Review your walk stats and route on the map at the end of a session before saving.
- **History:** Browse past walks and inspect individual route details on a map.
- **Dashboard:** Weekly summary, goal progress, and performance trend charts.
- **Settings:** Customize your distance goal, audio alert interval, and vibration preferences.
 
<br>
 
## 📷 Screenshots
 
<p align="center">
  <img src="./readme/mobile-1.jpeg" alt="Mobile: home" width="240px" />
  <img src="./readme/mobile-2.jpeg" alt="Mobile: active walk" width="240px" />
  <img src="./readme/mobile-3.jpeg" alt="Mobile: walk summary" width="240px" />
</p>
 
<p align="center"><sub>Mobile: home, active walk, and summary</sub></p>
 
<br>
 
<p align="center">
  <img src="./readme/web-1.jpeg" alt="Web: dashboard" width="720px" />
</p>
 
<p align="center"><sub>Web: dashboard with summary and progress charts</sub></p>
 
<br>
 
## 💻 Tech Stack
 
<br>
 
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)  
Framework connecting the project to mobile (Expo Go and native builds) and the web.
 
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)  
Core mobile UI layer built with native components.
 
![Expo Router](https://img.shields.io/badge/Expo_Router-000020?style=for-the-badge&logo=expo&logoColor=white)  
File-based routing: every file inside `app/` becomes a route.
 
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)  
End-to-end static typing across the codebase, verified via `npm run typecheck`.
 
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)  
Local mobile database (`expo-sqlite`) used to store walk records.
 
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-000000?style=for-the-badge&logo=react&logoColor=white)  
Local key-value storage for user session data and app settings.
 
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)  
Interactive map for the web version, powered by OpenStreetMap tiles.
 
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)  
HTTP client for communicating with the authentication API.
 
<br>
 
**Other libraries:** `react-native-maps` (mobile maps), `react-native-svg` (charts), `expo-location` (GPS), `expo-audio` (audio cues), and React Native's `Vibration` API (haptic feedback).
 
---
 
<br>
 
## 🚀 Getting Started
 
Prerequisites: Node.js installed and the **Expo Go** app on your mobile device (or an emulator).
 
```bash
npm install
cp .env.example .env      # sets the authentication API URL
npx expo start -c         # -c clears the Metro bundler cache

```

In the Expo CLI terminal, select your target platform: press `w` for web, `a` for Android, `i` for iOS, or scan the QR code with Expo Go.

**Environment variables** (`.env` file):

| Variable | Description |
| --- | --- |
| `EXPO_PUBLIC_LOCAL_API_URL` | Base URL for the authentication API (without a trailing slash) |

> After modifying `.env`, restart the server using `npx expo start -c` so Metro embeds the updated variable into the bundle.

> The authentication API may take a few seconds to wake up on the first request. The app waits up to 40 seconds before displaying a timeout error.

---

## 🗂️ Project Structure

```
📦 ultraride/
┣ 📂 app/                 →  Routes (Expo Router)
┃ ┣ 📂 (auth)/            →  Login and registration
┃ ┗ 📂 (app)/             →  Home, active walk, history, and settings
┣ 📂 components/
┃ ┣ 📂 ui/                →  Shared UI components across both platforms
┃ ┣ 📂 auth/ dashboard/ history/ settings/ walk/ layout/
┃ ┃                       →  Feature-specific components
┃ ┣ 📂 mobile/            →  Mobile-only components
┃ ┗ 📂 web/               →  Web-only components
┣ 📂 context/             →  Global state providers
┣ 📂 hooks/               →  Screen logic and data-access hooks
┣ 📂 integration/         →  External service & hardware integrations
┃ ┣ 📄 authIntegration.ts →  Login and registration API
┃ ┣ 📂 device/            →  GPS, audio, and vibration
┃ ┣ 📂 maps/              →  Mobile and web map implementations
┃ ┗ 📂 storage/           →  SQLite, localStorage, and AsyncStorage
┣ 📂 types/               →  Shared TypeScript definitions
┣ 📂 constants/           →  Theme colors and layout constants
┗ 📂 utils/               →  Distance, pace, formatting, and ID helpers

```

---

## 📚 Academic Context

Developed as an academic project for the **Advanced Web and Mobile Programming Techniques** (*Técnicas Avançadas de Programação Web e Mobile*) course at FATEC Zona Leste, focusing on layered architecture, platform separation between web and mobile, and integration with an external authentication API.

---
