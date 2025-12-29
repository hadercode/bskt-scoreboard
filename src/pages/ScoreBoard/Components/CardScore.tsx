import { Card } from '@/components/ui/card'

export const CardScore = ({ score, team, align } : { score: number, team: string, align: 'left' | 'right' }) => {
  return (
     <Card className="bg-slate-900/80 border-cyan-500/50 p-4 flex flex-col gap-4 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
        <div className="flex justify-between items-start">
            { align === 'left' && 
                <>
                <span className="text-6xl font-black text-white">{score}</span>
                <h2 className="text-2xl font-black text-cyan-400 tracking-tighter uppercase">{ team }</h2>
                </>
            }
            { align === 'right' && 
                <>
                <h2 className="text-2xl font-black text-cyan-400 tracking-tighter uppercase">{ team }</h2>
                <span className="text-6xl font-black text-white">{score}</span>
                </>
            }
        </div>
    </Card>
  )
}
