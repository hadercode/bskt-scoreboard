import { Button } from '@/components/ui/button'
import { ArrowBigLeft, ArrowBigRight, Bell } from 'lucide-react'
import { useState } from 'react';

export const CenterControl = () => {

    const [possession, setPossession] = useState('home'); // 'home' or 'away'

    return (
        <div className="col-span-2 flex flex-col gap-4 items-center justify-start pt-10">
            {/* Posesión */}
            <div 
                className="flex flex-col items-center gap-2 cursor-pointer w-full"
                onClick={() => setPossession(possession === 'home' ? 'away' : 'home')}
            >
                <div className={`w-full py-6 rounded-xl border-2 flex justify-center items-center transition-all duration-300 shadow-lg bg-cyan-950 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]`}>
                    {possession === 'home' ?   
                        <ArrowBigLeft className="w-12 h-12 text-cyan-400" />:
                        <ArrowBigRight className="w-12 h-12 text-cyan-400" />
                    }
                </div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Posesión</span>
            </div>

            {/* Sirena */}
            <Button className="w-full h-24 rounded-xl bg-red-900/20 border-2 border-red-800 text-red-500 hover:bg-red-900/40 hover:text-red-400 hover:border-red-500 transition-all mt-4 flex flex-col gap-2">
                <Bell className="w-8 h-8" />
                <span className="font-black tracking-widest">SIRENA</span>
            </Button>
        </div>
    )
}
