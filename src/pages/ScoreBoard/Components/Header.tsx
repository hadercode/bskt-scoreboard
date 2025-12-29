import { useState } from 'react';

import { Button } from '@/components/ui/button'
import { Pause, Play } from 'lucide-react'

export const Header = () => {

  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <header className="flex justify-between items-center mb-4 px-6 bg-slate-900/50 rounded-xl py-3 border border-slate-800">
        {/* Timeouts Local */}
        <div className="flex gap-2 items-center">
            <span className="text-slate-400 font-bold mr-2">TM</span>
            <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
            <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
            <div className="w-4 h-4 rounded-full bg-slate-700"></div>
        </div>

        {/* Reloj Central */}
        <div className="flex flex-col items-center">
            <div className="text-6xl font-mono font-bold text-green-400 tracking-wider drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">
                10:00
            </div>
            <div className="text-slate-400 text-sm font-bold tracking-widest uppercase">Periodo 1</div>
        </div>

        {/* Timeouts Visitante y Botón Play */}
        <div className="flex items-center gap-6">
             <div className="flex gap-2 items-center">
                <div className="w-4 h-4 rounded-full bg-rose-600 shadow-[0_0_10px_#e11d48]"></div>
                <div className="w-4 h-4 rounded-full bg-slate-700"></div>
                <div className="w-4 h-4 rounded-full bg-slate-700"></div>
                <span className="text-slate-400 font-bold ml-2">TM</span>
            </div>
            <Button 
                variant="default" 
                size="lg" 
                className="w-24"
                onClick={() => setIsPlaying(!isPlaying)}
            >
                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </Button>
        </div>
      </header>
  )
}
