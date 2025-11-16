# FocusPulse

A minimal productivity timer web app designed for students and developers, built with React, Vite, and TailwindCSS.

## Features

- 🕐 25-minute focus timer and 5-minute break timer
- ⏯️ Start, Pause, and Reset controls with smooth state transitions
- 📊 Tracks completed focus sessions per day with localStorage persistence
- 📈 Weekly session data visualization with Chart.js
- 📱 Responsive design that works on both mobile and desktop
- 💾 Data persistence using localStorage API

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: TailwindCSS
- **State Management**: React Hooks
- **Storage**: LocalStorage API
- **Charts**: Chart.js
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd FocusPulse
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Timer.jsx
│   ├── Controls.jsx
│   ├── Analytics.jsx
│   └── WeeklyChart.jsx
├── context/
│   └── TimerContext.jsx
├── App.jsx
└── main.jsx
```

## Deployment

This project can be deployed to Vercel with zero configuration. Simply connect your GitHub repository to Vercel and it will automatically deploy your application.

## Author

Soumya Suman Kar

## License

This project is licensed under the MIT License.