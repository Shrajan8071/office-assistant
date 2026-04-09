"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Timer as TimerIcon, Play, Pause, RotateCcw, SkipForward, Settings2, X, BriefcaseBusiness } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Base style mapping
const MODE_STYLES = {
  WORK: { label: 'Focus', color: 'text-rose-400', bg: 'bg-rose-500/10 text-rose-400', shadow: 'shadow-rose-500/20' },
  SHORT_BREAK: { label: 'Short Break', color: 'text-emerald-400', bg: 'bg-emerald-500/10 text-emerald-400', shadow: 'shadow-emerald-500/20' },
  LONG_BREAK: { label: 'Long Break', color: 'text-blue-400', bg: 'bg-blue-500/10 text-blue-400', shadow: 'shadow-blue-500/20' },
};

export default function PomodoroPage() {
  const [durations, setDurations] = useState({
    WORK: 25,
    SHORT_BREAK: 5,
    LONG_BREAK: 15
  });
  
  const [mode, setMode] = useState<keyof typeof MODE_STYLES>('WORK');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);
  const [showSettings, setShowSettings] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load customizations
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pomodoro-settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        setDurations(parsed);
        setTimeLeft(parsed['WORK'] * 60);
      }
    } catch(e) {}
    // Standard ding audio for completion
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
  }, []);

  const switchMode = useCallback((newMode: keyof typeof MODE_STYLES, forceDurations = durations) => {
    setMode(newMode);
    setTimeLeft(forceDurations[newMode] * 60);
    setIsActive(false);
  }, [durations]);

  const handleTimerComplete = useCallback(() => {
    setIsActive(false);
    audioRef.current?.play().catch(e => console.log('Audio blocked', e));

    if (mode === 'WORK') {
      const newCycles = cycles + 1;
      setCycles(newCycles);
      // Every 4 cycles, take a long break
      if (newCycles % 4 === 0) {
        switchMode('LONG_BREAK');
      } else {
        switchMode('SHORT_BREAK');
      }
    } else {
      switchMode('WORK');
    }
  }, [mode, cycles, switchMode]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerComplete();
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isActive, timeLeft, handleTimerComplete]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(durations[mode] * 60);
  };

  const skipTimer = () => handleTimerComplete();

  const handleSaveSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newDurations = {
      WORK: Math.max(1, Number(formData.get('WORK')) || 25),
      SHORT_BREAK: Math.max(1, Number(formData.get('SHORT_BREAK')) || 5),
      LONG_BREAK: Math.max(1, Number(formData.get('LONG_BREAK')) || 15)
    };
    
    setDurations(newDurations);
    localStorage.setItem('pomodoro-settings', JSON.stringify(newDurations));
    setShowSettings(false);
    
    // Automatically reset current timer to new setting safely
    setIsActive(false);
    setTimeLeft(newDurations[mode] * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentStyle = MODE_STYLES[mode];
  const progress = 1 - (timeLeft / (durations[mode] * 60));

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background relative overflow-hidden">
      
      {/* Settings Modal Overlay */}
      {showSettings && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass shadow-2xl p-6 sm:p-8 rounded-3xl w-full max-w-sm flex flex-col gap-6 relative animate-in fade-in zoom-in-95 duration-200">
            <Button variant="ghost" size="icon" className="absolute top-4 right-4 rounded-full" onClick={() => setShowSettings(false)}>
              <X className="w-4 h-4" />
            </Button>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
              <Settings2 className="w-5 h-5 text-white" />
              Timer Settings
            </h2>
            
            <form onSubmit={handleSaveSettings} className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <label className="text-rose-400 font-semibold tracking-wide">Focus (mins)</label>
                <input type="number" name="WORK" defaultValue={durations.WORK} min="1" max="180" className="w-24 bg-white/5 border border-white/10 rounded-lg p-2 text-center outline-none focus:border-rose-400 font-mono" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-emerald-400 font-semibold tracking-wide">Short Break (mins)</label>
                <input type="number" name="SHORT_BREAK" defaultValue={durations.SHORT_BREAK} min="1" max="60" className="w-24 bg-white/5 border border-white/10 rounded-lg p-2 text-center outline-none focus:border-emerald-400 font-mono" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-blue-400 font-semibold tracking-wide">Long Break (mins)</label>
                <input type="number" name="LONG_BREAK" defaultValue={durations.LONG_BREAK} min="1" max="60" className="w-24 bg-white/5 border border-white/10 rounded-lg p-2 text-center outline-none focus:border-blue-400 font-mono" />
              </div>
              
              <Button type="submit" className="w-full mt-4 bg-white/10 hover:bg-white/20">Save Configuration</Button>
            </form>
          </div>
        </div>
      )}

      {/* Decorative gradient orb */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] pointer-events-none transition-colors duration-1000 opacity-20 ${
        mode === 'WORK' ? 'bg-rose-500' : mode === 'SHORT_BREAK' ? 'bg-emerald-500' : 'bg-blue-500'
      }`} />

      {/* Header */}
      <header className="h-16 shrink-0 bg-background/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 sm:px-6 z-50 sticky top-0 transition-colors duration-500">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 flex border border-white/5 hover:border-white/20 bg-white/5 shadow-sm hover:shadow-md transition-all">
              <BriefcaseBusiness className="w-5 h-5 text-white/70" />
            </Button>
          </Link>
          <h1 className={`text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r to-white/70 tracking-tight flex items-center gap-2 ${
             mode === 'WORK' ? 'from-rose-400' : mode === 'SHORT_BREAK' ? 'from-emerald-400' : 'from-blue-400'
          }`}>
            <TimerIcon className={`hidden sm:block w-5 h-5 ${currentStyle.color}`} />
            Pomodoro
          </h1>
        </div>
        
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)} className="rounded-full w-10 h-10 flex">
            <Settings2 className="w-5 h-5 text-white/50" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 z-10 w-full max-w-lg mx-auto">
        
        {/* Mode Selector */}
        <div className="glass rounded-full p-1.5 flex items-center gap-1 mb-12 bg-black/20 overflow-x-auto max-w-full no-scrollbar">
          {(Object.keys(MODE_STYLES) as Array<keyof typeof MODE_STYLES>).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap ${
                mode === m 
                  ? `${MODE_STYLES[m].bg} shadow-lg ${MODE_STYLES[m].shadow}` 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {MODE_STYLES[m].label}
            </button>
          ))}
        </div>

        {/* Circular Timer Display */}
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 mb-12">
          {/* Progress Ring */}
          <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              className="text-white/5 stroke-current"
              strokeWidth="2"
              cx="50"
              cy="50"
              r="48"
              fill="transparent"
            />
            <circle
              className={`${currentStyle.color} stroke-current transition-all duration-1000 ease-linear`}
              strokeWidth="2"
              strokeLinecap="round"
              cx="50"
              cy="50"
              r="48"
              fill="transparent"
              strokeDasharray="301.59" /* 2 * PI * 48 */
              strokeDashoffset={301.59 * (1 - progress)}
            />
          </svg>
          
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-6xl sm:text-8xl font-black text-white tracking-tighter drop-shadow-2xl font-mono">
              {formatTime(timeLeft)}
            </span>
            <span className={`text-sm sm:text-base font-medium mt-2 tracking-widest uppercase ${currentStyle.color}`}>
              {currentStyle.label}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Button 
            variant="glass" 
            size="icon" 
            className="w-12 h-12 rounded-full border-white/10 hover:border-white/30 text-white/70"
            onClick={resetTimer}
          >
            <RotateCcw className="w-5 h-5" />
          </Button>

          <button 
            onClick={toggleTimer}
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
              isActive 
                ? 'bg-white/10 text-white backdrop-blur-md border border-white/20' 
                : `${currentStyle.bg.split(' ')[0]} ${currentStyle.color} border border-current`
            }`}
          >
            {isActive ? <Pause className="w-8 h-8 sm:w-10 sm:h-10 fill-current" /> : <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-2" />}
          </button>

          <Button 
            variant="glass" 
            size="icon" 
            className="w-12 h-12 rounded-full border-white/10 hover:border-white/30 text-white/70"
            onClick={skipTimer}
          >
            <SkipForward className="w-5 h-5" />
          </Button>
        </div>

        {/* Stats */}
        {cycles > 0 && (
          <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="text-sm text-white/50 tracking-widest uppercase mb-2">Sessions Completed</p>
            <div className="flex items-center justify-center gap-2">
              {[...Array(Math.min(cycles, 4))].map((_, i) => (
                <div key={i} className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
              ))}
              {cycles > 4 && <span className="text-white/70 font-semibold ml-2">+{cycles - 4}</span>}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
