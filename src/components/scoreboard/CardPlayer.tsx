import { ButtonFailedShot } from '@/pages/ScoreBoard/Components/ButtonFailedShot'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

export const CardPlayer = ({ player, setScore, onFoul }: { player: any, setScore:any, onFoul?: (id: number) => void }) => {
    const isFouledOut = (player.fouls ?? 0) >= 5;

    return (
        <Card
            key={player.id}
            className={`p-2 flex flex-col justify-between relative group transition-all cursor-pointer ${isFouledOut ? 'bg-red-900 border-red-700/60 hover:border-red-600' : 'bg-slate-900 border-cyan-900/50 hover:border-cyan-500'}`}>
                {isFouledOut && (
                    <div className="absolute top-1 right-1 text-[10px] font-bold tracking-wider uppercase bg-red-700 text-white px-2 py-0.5 rounded">Retirado</div>
                )}
        
        <div className="flex justify-between items-start">
            <span className="text-2xl font-black text-cyan-600">#{player.id}</span>
            <div className="flex flex-col items-end">
                <span className="text-xs text-slate-400 font-bold uppercase truncate max-w-[80px]">{player.name}</span>
                <span className="text-xs text-green-400">{player.points} pts</span>
            </div>
        </div>
        
        {/* Indicadores de faltas */}
        <div className="flex gap-1 mt-2 mb-2 justify-center">
            {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i < player.fouls ? 'bg-orange-500' : 'bg-slate-800'}`}></div>
            ))}
        </div>

        <div className="grid grid-cols-1 gap-1">
            <Button variant="destructive" className="h-8 text-xs" onClick={() => onFoul && onFoul(player.id)}>Falta</Button>
        </div>
    
        {/* Botones Acción Rápida (Aparecen al hover o siempre visibles en tablet) */}
        <div className="grid grid-cols-3 gap-1">
                { /* Plus */ }
                <Button variant="outline" className="h-8 text-xs bg-cyan-950/30 hover:bg-cyan-900 border-cyan-800 text-cyan-300" onClick={ () => setScore((prev: any) => ({ ...prev, score: prev.score + 1 })) } >+1</Button>
                <Button variant="outline" className="h-8 text-xs bg-cyan-950/30 hover:bg-cyan-900 border-cyan-800 text-cyan-300" onClick={ () => setScore((prev: any) => ({ ...prev, score: prev.score + 2 })) } >+2</Button>
                <Button variant="outline" className="h-8 text-xs bg-cyan-950/30 hover:bg-cyan-900 border-cyan-800 text-cyan-300" onClick={ () => setScore((prev: any) => ({ ...prev, score: prev.score + 3 })) } >+3</Button>
                
                { /* Failed shots */ }
                {[...Array(3)].map((_, i) => (
                    <ButtonFailedShot key={i} points={i + 1} />
                ))}
        </div>
    </Card>
  )
}
