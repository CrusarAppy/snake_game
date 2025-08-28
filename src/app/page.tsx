"use client";

import { useSnakeGame } from "@/hooks/use-snake-game";
import { GameBoard } from "@/components/game/game-board";
import { Scoreboard } from "@/components/game/scoreboard";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const {
    snake,
    food,
    score,
    highScore,
    level,
    isGameOver,
    colors,
    startGame,
    isRunning,
  } = useSnakeGame();

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-primary mb-6 font-headline">
          Snake Levels
        </h1>

        <Card className="overflow-hidden shadow-2xl" style={{ backgroundColor: colors.backgroundColor }}>
          <Scoreboard score={score} highScore={highScore} level={level} />
          <CardContent className="p-2 sm:p-4">
            <GameBoard snake={snake} food={food} colors={colors} />
          </CardContent>
        </Card>

        {!isRunning && !isGameOver && (
          <div className="mt-6 text-center">
            <Button onClick={startGame} size="lg" className="text-lg px-8 py-6">
              Start Game
            </Button>
          </div>
        )}
      </div>

      <AlertDialog open={isGameOver}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-bold">
              Game Over
            </AlertDialogTitle>
            <AlertDialogDescription className="text-lg">
              Your final score is: {score}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={startGame} className="text-lg">
              Play Again
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
