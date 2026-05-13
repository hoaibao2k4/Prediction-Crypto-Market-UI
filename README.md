# Prediction Market Frontend 📈

A high-performance, real-time prediction market interface built with React 19, Vite, and Tailwind CSS. This application allows users to predict price movements (UP/DOWN) of various cryptocurrency pairs with real-time feedback and sub-second synchronization.

## 🚀 Key Features

- **Real-time Charting**: Integrated with TradingView Lightweight Charts for smooth, interactive price visualization.
- **WebSocket Synchronization**: Sub-second updates for price data and round status changes using STOMP over SockJS.
- **Monotonic Clock Sync**: Advanced time synchronization logic using `performance.now()` to prevent clock drift and client-side time manipulation.
- **Dynamic Overlap Rounds**: Seamless transition between betting rounds with no downtime.
- **Responsive UI**: Premium dark-mode design with smooth animations powered by Framer Motion.
- **Secure Authentication**: JWT-based auth flow with automatic token refreshing and persistent sessions.

## 🛠 Tech Stack

- **Core**: React 19, TypeScript, Vite
- **State Management**: Redux Toolkit, RTK Query (with automatic rehydration via Redux Persist)
- **Styling**: Tailwind CSS 4, Framer Motion (Animations)
- **Real-time**: StompJS, SockJS-client
- **Charts**: Lightweight Charts (TradingView)
- **Forms**: React Hook Form, Zod (Validation)

## 🏗 Project Structure

```text
src/
├── components/     # Reusable UI components (Button, Table, Modal, etc.)
├── hooks/          # Custom business logic hooks (useSocket, useTimeSync, useAuth)
├── pages/          # Page layouts (Market, History, Auth)
├── stores/         # Redux slices and API definitions (RTK Query)
├── types/          # TypeScript interface definitions
├── utils/          # Helper functions (Date formatting, JSON parsing)
└── App.tsx         # Main entry point and routing
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (see below)
4. Start the development server:
   ```bash
   npm run dev
   ```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8081
```

## ⏱ Time Synchronization Logic

The application implements a "Server-side Source of Truth" approach for time management:
1. On initial load, the client calculates the **Round Trip Time (RTT)** and `TimeOffset` against the server.
2. Instead of relying on `Date.now()`, the countdown logic uses a **Monotonic Clock** (`performance.now()`).
3. This ensures that the UI countdown remains accurate even if the user changes their system clock or the browser throttles the background tab.

## 🔌 WebSocket Architecture

To optimize performance and reduce battery consumption on mobile devices:
- A **Single Shared Connection** is established using `useSocket`.
- Data streams (Price updates and Round events) are multiplexed through this connection.
- A **Global Event Bus** (Window DispatchEvent) is used to broadcast price updates to specific components (like the Chart) without triggering unnecessary React re-renders.
