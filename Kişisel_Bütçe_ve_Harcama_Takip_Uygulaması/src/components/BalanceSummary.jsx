import {useContext, useMemo} from "react";
import {GlobalContext} from "../context/GlobalState.jsx";

export const BalanceSummary = () => {
    const {transactions} = useContext(GlobalContext);
    const amounts = transactions.map(t => t.amount);
    const total = useMemo(() => amounts.reduce((acc, item) => acc + item, 0).toFixed(2), [amounts]);
    const income = useMemo(() => amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0).toFixed(2), [amounts]);
    const expense = useMemo(() => (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1).toFixed(2), [amounts]);

    return (
        <div className="text-center mb-8 relative z-10">
            <h4 className="text-blue-200 uppercase text-xs font-bold tracking-[0.2em] mb-2 opacity-80">Toplam
                Bakiye</h4>
            <h1 className="text-5xl font-extrabold text-white drop-shadow-[0_0_25px_rgba(59,130,246,0.6)]">
                ₺{total}
            </h1>
            <div className="flex justify-center gap-4 mt-8">
                <div className="w-1/2 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg">
                    <h4 className="text-xs font-bold uppercase text-teal-200 mb-1 opacity-80">Gelir</h4>
                    <p className="text-teal-400 font-bold text-xl">+₺{income}</p>
                </div>
                <div className="w-1/2 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg">
                    <h4 className="text-xs font-bold uppercase text-pink-200 mb-1 opacity-80">Gider</h4>
                    <p className="text-pink-500 font-bold text-xl">-₺{expense}</p>
                </div>
            </div>
        </div>
    );
};