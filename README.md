# Weather Now

A responsive weather forecast web application built with React and Vite. Search any city worldwide and instantly get real-time current conditions, an hourly breakdown, and a 7-day daily forecast — all powered by the free Open-Meteo API.


**[Live Demo](https://jeya-surya.github.io/React-Weather-App/)**

---

## Features

- **City Search** — Look up weather for any city in the world.
- **Current Conditions** — Displays temperature, apparent temperature, humidity, precipitation, and wind speed.
- **Hourly Forecast** — Hour-by-hour temperature and weather conditions for the current day.
- **7-Day Daily Forecast** — Daily high/low temperatures with weather condition icons.
- **Unit Toggle** — Switch between Celsius (°C) and Fahrenheit (°F) at any time; data re-fetches automatically.
- **Weather Themes** — UI adapts with condition-mapped visuals (sunny, rainy, snowy, stormy, etc.).
- **Default City** — Loads Chennai on startup as a default location.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite 7](https://vitejs.dev/) | Build tool & dev server |
| [Open-Meteo API](https://open-meteo.com/) | Free weather & geocoding data |
| ESLint | Code linting |

---

## Project Structure

```
Weather-App/
├── public/                      # Static public assets
├── src/
│   ├── App.jsx                  # Root component — state, API logic, routing
│   ├── App.css                  # App-level styles
│   ├── index.css                # Global styles
│   ├── main.jsx                 # React DOM entry point
│   ├── components/
│   │   ├── Header.jsx           # Logo + unit toggle dropdown
│   │   ├── Hero.jsx             # Search bar
│   │   ├── CurrentWeather.jsx   # Current conditions card
│   │   ├── HourlyForecast.jsx   # Hourly forecast strip
│   │   └── DailyForecast.jsx    # 7-day forecast list
│   └── assets/
│       ├── images/              # SVG icons and logo
│       └── fonts/               # Custom fonts
├── index.html                   # HTML entry point
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── package.json                 # Project metadata and dependencies
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Weather-App

# Install dependencies
npm install

# Start the development server
npm run dev