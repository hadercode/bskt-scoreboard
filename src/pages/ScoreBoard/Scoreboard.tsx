import { useState } from 'react';

import { Users} from 'lucide-react';

import { CardPlayer } from '@/components/scoreboard/CardPlayer';

import { CenterControl } from './Components/CenterControl';
import { Header } from './Components/Header';

import { usePlayers } from '@/hooks/usePlayers';
import { CardScore } from './Components/CardScore';
import { TotalFouls } from './Components/TotalFouls';

const Scoreboard = () => {
    
  const [homeTeam, sethomeTeam] = useState({
    name: 'LOCAL',
    color: 'blue',
    fouls: 3,
    score: 86
  });

  const [awayTeam, setawayTeam] = useState({
    name: 'VISITANTE',
    color: 'red',
    fouls: 5,
    score: 82
  });

  const players = usePlayers();

  // Mantener jugadores en estado para permitir mutaciones (p.ej. incrementar faltas)
  const [homePlayersState, setHomePlayersState] = useState(players.getHomePlayers());
  const [awayPlayersState, setAwayPlayersState] = useState(players.getAwayPlayers());

  return (
    <div className="w-full h-screen bg-slate-950 text-white p-4 overflow-hidden font-sans select-none flex flex-col">
      
      {/* --- HEADER: TIEMPO Y MARCADOR GLOBAL --- */}
      <Header />

      {/* --- BODY: ESTRUCTURA 3 COLUMNAS --- */}
      <div className="flex-1 grid grid-cols-12 gap-4 h-full">
        
        {/* === COLUMNA IZQUIERDA: LOCAL (AZUL) === */}
        <div className="col-span-5 flex flex-col gap-3">
            {/* Marcador Local */}
            <CardScore score={ homeTeam.score } team={homeTeam.name} align="right"/>

            {/* Faltas Equipo */}
            <TotalFouls total={homeTeam.fouls}/>

            {/* Jugadores en Cancha (Grid) */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 gap-2 overflow-y-auto pr-1">
              {homePlayersState.map((player) => (
                <CardPlayer 
                  key={player.id} 
                  player={player} 
                  setScore={sethomeTeam}
                  onFoul={(id: number) => setHomePlayersState(prev => prev.map(p => p.id === id ? { ...p, fouls: (p.fouls ?? 0) + 1 } : p))} />
              ))}
            </div>
        </div>

        {/* === COLUMNA CENTRAL: CONTROLES === */}
        <CenterControl />

        {/* === COLUMNA DERECHA: VISITANTE (ROJO) === */}
        <div className="col-span-5 flex flex-col gap-3">
            {/* Marcador Visitante */}
            <CardScore score={awayTeam.score} team={awayTeam.name} align="left"/>
            
            {/* Faltas Equipo */}
            <TotalFouls total={awayTeam.fouls}/>

             {/* Jugadores Visitantes (Placeholder estático) */}
             <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 gap-2 overflow-y-auto pl-1">
              {awayPlayersState.map((player) => (
                <CardPlayer 
                  key={player.id} 
                  player={player} 
                  setScore={ setawayTeam }
                  onFoul={(id: number) => setAwayPlayersState(prev => prev.map(p => p.id === id ? { ...p, fouls: (p.fouls ?? 0) + 1 } : p))} />
              ))}
            </div>
        </div>

      </div>

      {/* --- FOOTER: BANQUILLO --- */}
      <footer className="mt-2 h-12 bg-slate-800 rounded-t-xl flex justify-center items-center cursor-pointer hover:bg-slate-700 transition-colors border-t border-slate-600">
        <div className="flex items-center gap-2 text-slate-300 font-bold uppercase tracking-widest text-sm">
            <Users className="w-5 h-5" />
            <span>Sustituciones / Banquillo</span>
        </div>
      </footer>
    </div>
  );
}

export default Scoreboard;