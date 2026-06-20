import { useEffect, useState } from 'react';
import { useTestStore } from '../store/useTestStore';
import { Button } from '@/components/ui/button';
import { Play, Pause, Square } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function Timer({ onTimeUp }: { onTimeUp: () => void }) {
  const { timeRemaining, setTimeRemaining } = useTestStore();
  const [isRunning, setIsRunning] = useState(true);

  const totalTime = 60 * 60; // 60 minutes
  const progress = ((totalTime - timeRemaining) / totalTime) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      setIsRunning(false);
      onTimeUp();
    }
    return () => clearInterval(interval);
  }, [isRunning, timeRemaining, setTimeRemaining, onTimeUp]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-card border rounded-xl shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-mono font-bold tracking-tight">
          {formatTime(timeRemaining)}
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setIsRunning(!isRunning)}
            className="h-8 w-8"
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button 
            variant="destructive" 
            size="sm" 
            onClick={() => onTimeUp()}
            className="h-8 text-xs font-semibold"
          >
            Submit Early
          </Button>
        </div>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
