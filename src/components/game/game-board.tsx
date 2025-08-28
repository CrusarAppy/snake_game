"use client";

import type { FC } from 'react';
import { BOARD_SIZE } from '@/lib/constants';
import type { Coordinates, GameColors } from '@/lib/types';
import { cn } from '@/lib/utils';

interface GameBoardProps {
  snake: Coordinates[];
  food: Coordinates;
  colors: GameColors;
}

export const GameBoard: FC<GameBoardProps> = ({ snake, food, colors }) => {
  const gridCells = Array.from({ length: BOARD_SIZE * BOARD_SIZE });

  return (
    <div
      className="relative aspect-square w-full grid-cols-[repeat(var(--board-size),_1fr)] grid-rows-[repeat(var(--board-size),_1fr)] grid rounded-md border-2 border-primary/20 shadow-inner"
      style={{ '--board-size': BOARD_SIZE, backgroundColor: colors.backgroundColor } as React.CSSProperties}
    >
      {gridCells.map((_, index) => (
        <div key={index} className="aspect-square border-[0.5px] border-primary/5"></div>
      ))}
      {snake.map((segment, index) => (
        <div
          key={index}
          className={cn(
            'absolute rounded-[2px] transition-[left,top] duration-75',
            { 'rounded-sm': index === 0 }
          )}
          style={{
            top: `calc(${segment.y} / var(--board-size) * 100%)`,
            left: `calc(${segment.x} / var(--board-size) * 100%)`,
            width: `calc(1 / var(--board-size) * 100%)`,
            height: `calc(1 / var(--board-size) * 100%)`,
            backgroundColor: colors.snakeColor,
            transform: index === 0 ? 'scale(1.1)' : 'scale(1)',
            zIndex: snake.length - index,
          }}
          aria-label="Snake segment"
        />
      ))}
      <div
        className="absolute rounded-full transition-all duration-200 ease-in-out"
        style={{
          top: `calc(${food.y} / var(--board-size) * 100%)`,
          left: `calc(${food.x} / var(--board-size) * 100%)`,
          width: `calc(1 / var(--board-size) * 100%)`,
          height: `calc(1 / var(--board-size) * 100%)`,
          backgroundColor: colors.foodColor,
          transform: 'scale(0.9)',
          boxShadow: `0 0 10px ${colors.foodColor}`,
        }}
        aria-label="Food"
      />
    </div>
  );
};
