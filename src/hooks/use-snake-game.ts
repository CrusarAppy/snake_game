"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Coordinates, Direction, GameColors } from '@/lib/types';
import {
  BOARD_SIZE,
  INITIAL_SNAKE_POSITION,
  INITIAL_FOOD_POSITION,
  BASE_SPEED_MS,
  SPEED_INCREMENT,
  SCORE_PER_FOOD,
  LEVEL_UP_SCORE,
} from '@/lib/constants';
import { generateColorPalette } from '@/ai/flows/generate-color-palette';

const HIGH_SCORE_KEY = 'snake-high-score';

export const useSnakeGame = () => {
  const [snake, setSnake] = useState<Coordinates[]>(INITIAL_SNAKE_POSITION);
  const [food, setFood] = useState<Coordinates>(INITIAL_FOOD_POSITION);
  const direction = useRef<Direction>({ x: 0, y: -1 }); // Start moving up
  const [speed, setSpeed] = useState<number>(BASE_SPEED_MS);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [colors, setColors] = useState<GameColors>({
    snakeColor: '#228B22', // Forest Green
    foodColor: '#FF4500', // Bright Red
    backgroundColor: '#F0FAF0', // Very Light Green
  });
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Coordinates[]): Coordinates => {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        return newFood;
      }
    }
  }, []);
  
  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE_POSITION);
    setFood(generateFood(INITIAL_SNAKE_POSITION));
    direction.current = { x: 0, y: -1 };
    setSpeed(BASE_SPEED_MS);
    setScore(0);
    setLevel(1);
    setIsGameOver(false);
    setColors({
      snakeColor: '#228B22',
      foodColor: '#FF4500',
      backgroundColor: '#F0FAF0',
    });
  }, [generateFood]);

  const startGame = () => {
    resetGame();
    setIsRunning(true);
  };
  
  const handleLevelUp = useCallback(async (newLevel: number) => {
    try {
      const newPalette = await generateColorPalette({ level: newLevel });
      setColors({
        snakeColor: newPalette.snakeColor,
        foodColor: newPalette.foodColor,
        backgroundColor: newPalette.backgroundColor,
      });
    } catch (error) {
      console.error("Failed to generate new color palette:", error);
    }
  }, []);

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };
      head.x += direction.current.x;
      head.y += direction.current.y;

      // Wall collision
      if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
        setIsGameOver(true);
        setIsRunning(false);
        return prevSnake;
      }

      // Self collision
      for (let i = 1; i < newSnake.length; i++) {
        if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
          setIsGameOver(true);
          setIsRunning(false);
          return prevSnake;
        }
      }

      newSnake.unshift(head);

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prevScore => prevScore + SCORE_PER_FOOD);
        setFood(generateFood(newSnake));
        
        const newScore = score + SCORE_PER_FOOD;
        if (newScore > 0 && newScore % LEVEL_UP_SCORE === 0) {
          setLevel(prevLevel => {
            const newLevel = prevLevel + 1;
            setSpeed(s => Math.max(50, s - SPEED_INCREMENT));
            handleLevelUp(newLevel);
            return newLevel;
          });
        }

      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, score, generateFood, handleLevelUp]);


  useEffect(() => {
    if (typeof window !== 'undefined') {
        const storedHighScore = localStorage.getItem(HIGH_SCORE_KEY);
        if (storedHighScore) {
            setHighScore(parseInt(storedHighScore, 10));
        }
    }
  }, []);
  
  useEffect(() => {
    if (isGameOver && score > highScore) {
      setHighScore(score);
       if (typeof window !== 'undefined') {
        localStorage.setItem(HIGH_SCORE_KEY, score.toString());
      }
    }
  }, [isGameOver, score, highScore]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (!isRunning) return;

      const newDirection = { ...direction.current };

      if ((key === 'ArrowUp' || key.toLowerCase() === 'w') && direction.current.y === 0) {
        newDirection.x = 0;
        newDirection.y = -1;
      } else if ((key === 'ArrowDown' || key.toLowerCase() === 's') && direction.current.y === 0) {
        newDirection.x = 0;
        newDirection.y = 1;
      } else if ((key === 'ArrowLeft' || key.toLowerCase() === 'a') && direction.current.x === 0) {
        newDirection.x = -1;
        newDirection.y = 0;
      } else if ((key === 'ArrowRight' || key.toLowerCase() === 'd') && direction.current.x === 0) {
        newDirection.x = 1;
        newDirection.y = 0;
      }
      
      direction.current = newDirection;
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRunning]);

  useEffect(() => {
    if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
    }
    if (isRunning && !isGameOver) {
        gameLoopRef.current = setInterval(moveSnake, speed);
    }

    return () => {
        if (gameLoopRef.current) {
            clearInterval(gameLoopRef.current);
        }
    };
  }, [isRunning, isGameOver, speed, moveSnake]);

  return { snake, food, score, highScore, level, isGameOver, colors, startGame, isRunning };
};
