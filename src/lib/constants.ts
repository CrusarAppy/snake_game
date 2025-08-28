import type { Coordinates, Direction } from './types';

export const BOARD_SIZE = 20;
export const INITIAL_SNAKE_POSITION: Coordinates[] = [{ x: 10, y: 10 }];
export const INITIAL_FOOD_POSITION: Coordinates = { x: 15, y: 15 };
export const BASE_SPEED_MS = 200;
export const SPEED_INCREMENT = 15;
export const SCORE_PER_FOOD = 10;
export const LEVEL_UP_SCORE = 50;
