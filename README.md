# React Native App UIs — Multi-UI Clean Architecture Showcase

An Expo + React Native mobile showcase repository built with **Clean Architecture** (`domain/`, `application/`, `infrastructure/`, `presentation/`) and a shared React Native UI Kit (`@core/presentation/ui-kit`), targeting **Android**, **iOS**, and **Web** (`react-native-web`).

## UI Concepts Included

1. **01 · HavenNG Real Estate (`src/uis/real-estate/`)** — Nigerian Naira (`₦`) property discovery across Lagos, Abuja, Port Harcourt, and Aba with Intro, Google/Email OTP Auth, Discover, Explore Map, Property Details, Cost Breakdown sheet, Inspection Booking, and Agent Messages.
2. **02 · KoloPay Naira Wallet (`src/uis/fintech-wallet/`)** — Nigerian Naira wallet with balance privacy toggle, virtual card freeze/unfreeze, NIP transfers, savings pots, and transaction receipts.
3. **03 · Zuri Stays & Concierge (`src/uis/hospitality-stays/`)** — Boutique Nigerian getaway stays with interactive night/guest calculator, concierge add-ons, and trip itineraries.

## Running on Android

```bash
npm install
npx expo start --android
```

- **Physical Android device:** Install **Expo Go** from Google Play, run `npx expo start`, and scan the QR code.
- **Android Emulator:** Start an emulator in Android Studio, then run `npm run android`.
- **Browser Preview:** Run `npm run web` (`http://localhost:5173`).

## Checks & Tests

```bash
npm run lint
npm test
npm run build:web
```
