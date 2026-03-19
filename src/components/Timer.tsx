import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer as TimerIcon } from 'lucide-react';

interface TimerProps {
  initialMinutes?: number;
}

export default function Timer({ initialMinutes = 15 }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [inputMinutes, setInputMinutes] = useState(initialMinutes.toString());
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(parseInt(inputMinutes || '0') * 60);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputMinutes(val);
    if (!isActive) {
      const mins = parseInt(val || '0');
      setTimeLeft(mins * 60);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-sm">
      <div className="flex items-center gap-2 mb-4 text-stone-600">
        <TimerIcon size={20} />
        <h3 className="font-medium uppercase tracking-wider text-xs">Cleaning Timer</h3>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="text-5xl font-mono font-light tracking-tighter text-stone-800">
          {formatTime(timeLeft)}
        </div>

        <div className="flex items-center gap-3">
          <input
            type="number"
            value={inputMinutes}
            onChange={handleInputChange}
            placeholder="Mins"
            className="w-16 px-2 py-1 bg-white border border-stone-200 rounded text-center text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <button
            onClick={toggleTimer}
            className={`p-3 rounded-full transition-all ${
              isActive 
                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            {isActive ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            onClick={resetTimer}
            className="p-3 bg-stone-100 text-stone-600 rounded-full hover:bg-stone-200 transition-all"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
