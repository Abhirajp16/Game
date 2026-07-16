import "./App.css";
import Header from "./components/Header";
import Gameboard from "./components/GameBoard";
import GameOver from "./components/GameOver";
import ScoreBoard from "./components/scoreBoard";
import Controls from "./components/Controls";
import { useState, useEffect } from "react";

function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(60);
  const [shipPosition, setshipPosition] = useState(1);

  const [laserVisible, setLaserVisible] = useState(false);
  const [laserY, setlaserY] = useState(100);

  const [isPlaying, setIsPlaying] = useState(true);

  const [enemies, setEnemies] = useState([
    { id: 1, lane: 0, top: 40 },
    { id: 2, lane: 1, top: 40 },
    { id: 3, lane: 2, top: 40 },
  ]);

  const moveLeft = () => {
    if (shipPosition > 0) {
      setshipPosition((prev) => prev - 1);
    }
  };

  const moveRight = () => {
    if (shipPosition < 2) {
      setshipPosition((prev) => prev + 1);
    }
  };

  const shoot = () => {
    if (laserVisible || !isPlaying) return;

    setLaserVisible(true);
    setlaserY(100);
  };

  const restartGame = () => {
    setScore(0);
    setTime(60);
    setshipPosition(1);
    setLaserVisible(false);
    setlaserY(100);
    setIsPlaying(true);

    setEnemies([
      { id: Date.now() + 1, lane: 0, top: 40 },
      { id: Date.now() + 2, lane: 1, top: 40 },
      { id: Date.now() + 3, lane: 2, top: 40 },
    ]);
  };

  // Timer
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Laser movement
  useEffect(() => {
    if (!laserVisible || !isPlaying) return;

    const interval = setInterval(() => {
      setlaserY((prev) => prev - 10);
    }, 40);

    return () => clearInterval(interval);
  }, [laserVisible, isPlaying]);

  // Reset laser
  useEffect(() => {
    if (laserY < 0) {
      setLaserVisible(false);
      setlaserY(100);
    }
  }, [laserY]);

  // Enemy movement
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setEnemies((prev) =>
        prev.map((enemy) => ({
          ...enemy,
          top: enemy.top > 420 ? 40 : enemy.top + 5,
          lane:
            enemy.top > 420
              ? Math.floor(Math.random() * 3)
              : enemy.lane,
        }))
      );
    }, 40);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Collision detection
  useEffect(() => {
    if (!laserVisible || !isPlaying) return;

    const gameBoardHeight = 400;
    
    enemies.forEach((enemy) => {
      const enemyTop = enemy.top;
      const enemyBottom = enemy.top + 55; // Enemy size is 55px
      const laserTopPosition = gameBoardHeight - laserY; // Convert bottom to top

      if (
        enemy.lane === shipPosition &&
        laserTopPosition >= enemyTop &&
        laserTopPosition <= enemyBottom
      ) {
        setScore((prev) => prev + 1);
        setLaserVisible(false);
        setlaserY(100);

        setEnemies((prev) =>
          prev.map((e) =>
            e.id === enemy.id
              ? {
                  ...e,
                  top: 40,
                  lane: Math.floor(Math.random() * 3),
                }
              : e
          )
        );
      }
    });
  }, [laserY, enemies, laserVisible, shipPosition, isPlaying]);

  return (
    <div className="app">
      <Header />

      <ScoreBoard score={score} time={time} />

      <Gameboard
        shipPosition={shipPosition}
        enemies={enemies}
        laserVisible={laserVisible}
        laserY={laserY}
      />

      {isPlaying ? (
        <Controls
          moveLeft={moveLeft}
          moveRight={moveRight}
          shoot={shoot}
        />
      ) : (
        <GameOver restartGame={restartGame} />
      )}
    </div>
  );
}

export default App;