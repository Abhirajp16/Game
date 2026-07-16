# 🚀 Space Shooter Lite

A fun and interactive space shooter game built with React and Vite. Defend against incoming enemies by shooting them down before time runs out!

![Space Shooter Game](https://img.shields.io/badge/React-19.2.7-blue) ![Vite](https://img.shields.io/badge/Vite-8.1.1-646CFF) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎮 Game Features

- **Time-Based Challenge**: 60 seconds to score as many points as possible
- **Three Lane System**: Move your spaceship left, right, or center
- **Enemy Waves**: Enemies continuously spawn and move down the screen
- **Laser Shooting**: Fire lasers to destroy enemies
- **Score Tracking**: Real-time score updates as you hit enemies
- **Game Over Screen**: Restart functionality to play again

## 🎯 How to Play

1. **Move**: Use the **Left** and **Right** buttons to navigate between lanes
2. **Shoot**: Click the **Shoot** button to fire lasers at enemies
3. **Score**: Hit enemies in your lane to increase your score
4. **Win**: Get the highest score before the timer runs out!
5. **Restart**: Click **Play Again** when the game ends

## 🛠️ Technologies Used

- **React 19.2.7** - UI library for building the game interface
- **Vite 8.1.1** - Fast build tool and development server
- **CSS3** - Custom styling and animations
- **JavaScript ES6+** - Game logic and state management

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/space-shooter-lite.git
   cd space-shooter-lite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🗂️ Project Structure

```
space-shooter-lite/
├── public/
│   ├── favicon.svg          # Game favicon
│   └── icons.svg            # SVG icons
├── src/
│   ├── assets/              # Images and static assets
│   │   └── hero.png
│   ├── components/          # React components
│   │   ├── Controls.jsx     # Game control buttons
│   │   ├── Enemy.jsx        # Enemy component
│   │   ├── GameBoard.jsx    # Main game board
│   │   ├── GameOver.jsx     # Game over screen
│   │   ├── Header.jsx       # Game header
│   │   ├── Laser.jsx        # Laser projectile
│   │   ├── Spaceship.jsx    # Player spaceship
│   │   └── scoreBoard.jsx   # Score and timer display
│   ├── App.jsx              # Main app component with game logic
│   ├── App.css              # Main styles
│   ├── index.css            # Global styles
│   └── main.jsx             # App entry point
├── .gitignore               # Git ignore rules
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML template
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎨 Component Overview

### Core Components

- **App.jsx** - Main game logic, state management, and collision detection
- **GameBoard.jsx** - Renders the game area with enemies, spaceship, and laser
- **Spaceship.jsx** - Player's spaceship with 3-lane positioning
- **Enemy.jsx** - Enemy entities that move down the screen
- **Laser.jsx** - Projectile fired by the spaceship
- **ScoreBoard.jsx** - Displays current score and remaining time
- **Controls.jsx** - Game control buttons (Left, Right, Shoot)
- **GameOver.jsx** - End screen with restart option
- **Header.jsx** - Game title and description

## 🎮 Game Mechanics

### Collision Detection
- Laser position is calculated from bottom
- Enemies have top-based positioning
- Collision occurs when laser and enemy occupy the same lane and overlap vertically

### Enemy Behavior
- 3 enemies spawn simultaneously in different lanes
- Move downward continuously
- Reset to top with random lane when reaching bottom
- Respawn in random lane when hit

### Scoring System
- +1 point for each enemy destroyed
- Score resets on game restart
- Final score displayed on game over screen

## 🔧 Configuration

### Customize Game Settings

Edit values in `App.jsx`:

```javascript
// Initial game time (in seconds)
const [time, setTime] = useState(60);

// Enemy movement speed (lower = faster)
const interval = setInterval(() => {
  // ... enemy.top + 5 (increase for faster movement)
}, 40); // 40ms interval

// Laser speed
const interval = setInterval(() => {
  setlaserY((prev) => prev - 10); // Increase for faster lasers
}, 40);
```

## 🐛 Known Issues & Fixes

- ✅ **Play Again Button** - Fixed prop mismatch
- ✅ **Score Display** - Removed hardcoded values
- ✅ **Collision Detection** - Fixed coordinate system conversion
- ✅ **Enemy IDs** - Using timestamps to avoid React key conflicts

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

- React team for the amazing library
- Vite for the blazing fast build tool
- Emoji icons used in the game (🚀, 🦠, 🔴)

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Contact: your.email@example.com

---

⭐ **Star this repo** if you enjoyed the game!
