
export const TotalFouls = ({ total }: { total: number }) => {
  return (
    <div className="flex justify-center items-center bg-slate-950/50 p-2 rounded-lg border border-slate-800">
        <span className="text-rose-200 font-semibold text-right">
            { total < 5 ?
                <>
                    Faltas Equipo: <span className="text-white text-xl">{total}</span>
                </> :   
                <>
                    <span className="text-yellow-400 font-black mr-2">BONUS</span> Faltas: <span className="text-white text-xl">{total}</span>
                </>
            }
        </span>
    </div>
  )
}
