# myMacroApp: Macro Tracker

A mobile app for logging meals and tracking daily calories and macronutrients (protein, carbs, and fat), built with React Native and Expo.

<!-- Add 2-3 screenshots. Create an images/ folder in the repo and upload them. -->
<p align="center">
  <img src="images/home.png" width="250" alt="Daily log with macro totals" />
  <img src="images/add-meal.png" width="250" alt="Building a meal from food components" />
  <img src="images/date-strip.png" width="250" alt="Browsing previous days" />
</p>

## Overview

I've always been passionate about fitness and nutrition, and I built this app to make daily macro tracking quick and simple. After being a user of other food tracking apps, I found what features I liked, incorporate them in my app, and improve the features I didn't like. Each meal is built from individual foods, so you can log exactly what you ate, and the app totals calories, protein, carbs, and fat for the day. The use of A.I is to make the tracking easier on days where you don't have time to fully log each ingredient. A date strip lets you look back at previous days, and everything is saved on the device so your history is there when you reopen the app.

## Features

- **Daily macro summary:** running totals of calories, protein, carbs, and fat for the selected day
- **Meals built from food components:** name a meal (for example, Breakfast), then add as many foods as you like, each with its own calories and macros
- **Edit and delete:** reopen any logged meal to change its foods, or delete the whole meal
- **Date navigation:** a 14-day date strip to switch between days, with the current day labeled "Today"
- **Persistent storage:** meals are saved locally with AsyncStorage, so data survives closing the app
- **Input checks:** a meal can't be saved without a name and at least one food

## Tech Stack

| | |
|---|---|
| Framework | React Native 0.81 with Expo SDK 54 |
| Language | JavaScript (React 19) |
| State | React hooks (`useState`, `useEffect`) |
| Storage | `@react-native-async-storage/async-storage` |
| Platforms | iOS and Android (portrait, light mode) |

## How It Works

All meals live in a single object keyed by date, so each day's data stays separate. Switching days changes which key is read, and each day's totals are computed by summing the foods across that day's meals. Whenever the data changes, it is written to AsyncStorage as JSON, and it is loaded back when the app starts.

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) (LTS version)
- [Expo Go](https://expo.dev/go) on your phone, or an iOS simulator (requires Xcode) or Android emulator

### Run the app

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
npm install
npm start
```

Then scan the QR code with Expo Go, or press `i` for the iOS simulator or `a` for an Android emulator.

## Project Structure

```
.
├── App.js                      # Main screen, state, and storage logic
├── index.js                    # App entry point
├── app.json                    # Expo configuration
├── assets/                     # App icon and splash images
├── components/
│   ├── DateStrip.js            # Scrollable row of dates
│   ├── MealForm.js             # Form to add or edit a meal
│   ├── FoodComponentForm.js    # Form to add a single food to a meal
│   └── MealCard.js             # Displays a logged meal
└── utils/
    └── dates.js                # Date helpers (todayString, buildDateRange)
```

## What I Learned

- Structuring app state around a date-keyed object so each day's data stays separate and easy to update
- Persisting data on-device with AsyncStorage, including loading on startup and saving on every change
- Building reusable components, and reusing one form for both adding and editing a meal
- [Add one challenge you ran into and how you solved it]

## Roadmap

- [ ] Daily calorie and macro goals with progress bars
- [ ] Workout logging to pair training with nutrition
- [ ] Weekly charts and trends
- [ ] Saved meals and favorite foods
- [ ] Food search through a nutrition database API

## Author

**[Your Name]**, Master's student in Data Analytics and AI at [University]
[LinkedIn](https://www.linkedin.com/in/YOUR-PROFILE) | [GitHub](https://github.com/YOUR-USERNAME)
