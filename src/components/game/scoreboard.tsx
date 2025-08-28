"use client";

import type { FC } from 'react';
import { Separator } from '@/components/ui/separator';

interface ScoreboardProps {
  score: number;
  highScore: number;
  level: number;
}

export const Scoreboard: FC<ScoreboardProps> = ({ score, highScore, level }) => {
  return (
    <div className="flex justify-between items-center p-4 bg-card/50 text-card-foreground">
      <div className="text-center">
        <span className="text-sm font-medium text-muted-foreground">SCORE</span>
        <p className="text-2xl font-bold text-primary">{score}</p>
      </div>
      <Separator orientation="vertical" className="h-10" />
      <div className="text-center">
        <span className="text-sm font-medium text-muted-foreground">LEVEL</span>
        <p className="text-2xl font-bold text-primary">{level}</p>
      </div>
       <Separator orientation="vertical" className="h-10" />
      <div className="text-center">
        <span className="text-sm font-medium text-muted-foreground">HIGH SCORE</span>
        <p className="text-2xl font-bold text-primary">{highScore}</p>
      </div>
    </div>
  );
};
