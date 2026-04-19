<h1 align="center">🧠 NeuroMonitor</h1>

<p align="center">
Clinical EEG Monitoring & Real-Time Seizure Detection 
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-Expo-blue?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Platform-Android-green?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge"/>
</p>

**NeuroMonitor** is a high-fidelity, React Native-based clinical application designed to monitor live Electroencephalogram (EEG) streams, track real-time patient vitals, and automatically alert medical personnel of potential seizure risks.

Originally prototyped in Google Stitch, this application implements a strict "High-Fidelity Clinician" design philosophy, focusing on visual clarity, cognitive ease for medical staff, and instantaneous alert mechanics during emergencies.

---




## 🌟 Key Features

*   **Live EEG Stream Monitoring:** Real-time data visualization of patient brainwaves using low-latency SVG charting. Tracks Alpha, Beta, and Theta rhythms.
*   **Seizure Risk Modeler:** A dynamic risk gauge built into the dashboard that alerts staff when thresholds approximate seizure onsets.
*   **Emergency Alert Protocol (SOS):** High-priority UI mechanics using deep visibility colors (pure reds/gradients) to guide clinicians through immediate seizure protocols (e.g., airway clearance, medication administration).
*   **Tonal UI Layering:** Removes stark borders ("No-Line Rule") and uses ambient, tonal layer shifts to create a clean, non-fatiguing visual experience for nurses working long shifts.
*   **Hardware Agnostic:** Ready to integrate with edge processing chips (e.g., Raspberry Pi nodes) for remote EEG data gathering.

---


## 📱 App Screenshots

<p align="center">
  <img src="https://github.com/user-attachments/assets/3874b4bc-7787-458d-9569-0a7d08011bc2" width="19%" />
  <img src="https://github.com/user-attachments/assets/67d5cad9-a1d3-42e1-9183-0240886b564f" width="19%" />
  <img src="https://github.com/user-attachments/assets/f705ed7b-5469-452a-bbdd-9b01984a6d91" width="19%" />
  <img src="https://github.com/user-attachments/assets/c73c9fe3-5f3f-472c-9efb-f95eee8d823b" width="19%" />
  <img src="https://github.com/user-attachments/assets/0777d813-ce0e-4655-851d-c47f53d69ed7" width="19%" />
</p>


## 📱 Application Flow

1. **Dashboard Home:** The active vitals hub. Shows the 15% Seizure Risk probability gauge, real-time EEG waves (Channel A1), Battery Status of the attached monitors, and active vital signs (SpO2, Body Temp, Heart Rate).
2. **Emergency Alert:** Focuses completely on clinical action. Displays patient information alongside emergency protocols for the clinical team to follow during intense seizure propagation.
3. **Emergency Contacts:** A highly accessible list of critical care staff (ICU nurses, Attending Neurologists, Rapid Response).
4. **History Logs:** A detailed chronological audit trail mapping out patient events, medication times, and automated hardware alerts.
5. **System Settings:** Hardware configuration panel for pairing Edge Processors/Sensors, managing cloud sync variables, and toggling critical alert overrides (loud alarms, auto-SMS dispatch).

---

## 🛠 Tech Stack

*   **Framework:** React Native / Expo
*   **Navigation:** React Navigation (`@react-navigation/native-stack`)
*   **Data Visualization:** `react-native-svg` for 2px precision stroke graphs.
*   **Styling Engine:** Custom Design Token System in TypeScript (`Theme.ts`), heavily utilizing `expo-linear-gradient` and Google Fonts (Manrope for headlines, Inter for data readability).

---

## 🚀 How to Run the Project Locally

If you want to boot this project up on your own machine to contribute or test the UI, please follow these steps:

### Prerequisites
* Ensure you have [Node.js](https://nodejs.org/) installed.
* Ensure you have [Android Studio](https://developer.android.com/studio) installed (with an Android Emulator configured to test the app visually).

### Installation

1. **Clone or Download the Repository**
2. **Navigate to the Project Directory:**
   ```bash
   cd eeg-app
   ```
3. **Install Dependencies:**
   ```bash
   npm install
   ```
4. **Start the Development Server:**
   ```bash
   npm run android
   ```
   *(If your Android Emulator is open, Metro Bundler will automatically detect it, compile the React Native shell, and launch the application directly on the screen).*

### Helpful Commands
* Press **`r`** in the terminal to force reload the application if you make code changes.
* Press **`j`** in the terminal to open the React Native debugger for inspecting elements or network requests.

---

## 📦 How to Generate an APK Locally (Without Expo Cloud)

If you need to generate a standalone `.apk` file to install on a physical Android device without setting up an Expo EAS Cloud account, you can compile it locally using Android's native Gradle tools.

### 1. Generate the Native Android Project
By default, Expo hides the native Java/Kotlin code. To compile the app via Gradle, you must first output these native wrapper files automatically:
```bash
npx expo prebuild -p android
```
*(Note: If you've already run `npm run android` during development, this `android/` directory is automatically generated for you.)*

### 2. Compile the Code using Gradle
Navigate into the generated `android` folder and execute the native release task. This bundles your React Native code and compiles the Java/Kotlin template into an APK.
```powershell
cd android
.\gradlew assembleRelease
```
*(On Mac/Linux, use `./gradlew assembleRelease`)*. This process usually takes 3 to 6 minutes the first time it runs.

### 3. Locate your APK
Once Gradle has completed the build, the final `.apk` file will be exported deep within the android folder. You can navigate to it using your file explorer or terminal:
`android/app/build/outputs/apk/release/app-release.apk`

Transfer this file directly to your phone via USB or cloud drive, open it, and install! *(By default, Expo configures Gradle to sign this file with a local `debug.keystore` which makes it perfectly safe and installable for manual side-loading).*


