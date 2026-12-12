# PetrolCost 2

Android app for tracking fuel refills: cost, liters and consumption (l/100 km).

[Русская версия](README.ru.md)

## Features

- Log refills (full or partial tank)
- Consumption calculated on full refills
- History and monthly summary
- Backup to file and restore

Data is stored on the device only.

## Run

```sh
npm install
npm start       # Expo dev server
npm run build   # Android APK via EAS
```

Stack: Expo SDK 48, React Native 0.71, expo-router.
