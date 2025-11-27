import React, {useContext} from "react";
import {GlobalContext} from "../context/GlobalState.jsx";

export const TransactionList = () => {
    const {transactions, deleteTransaction} = useContext(GlobalContext);
    return (
        <div className="mb-8 relative z-10">
            <h3 className="text-blue-100 font-bold text-lg mb-4 border-b border-white/10 pb-2">İşlem Geçmişi</h3>
            <ul className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {transactions.length === 0 && (
                    <p className="text-gray-400 text-sm text-center italic mt-10">Sessiz uzay... Henüz işlem yok.</p>)}
                {transactions.map(t => (
                    <li key={t.id}
                        className={`group flex justify-between items-center p-3 rounded-xl backdrop-blur-md border transition-all duration-300 hover:scale-[1.01] hover:bg-white/10 ${t.amount < 0 ? 'bg-white/5 border-pink-500/20' : 'bg-white/5 border-teal-500/20'}`}>
                        <span className="text-gray-200 font-medium">{t.text}</span>
                        <div className="flex items-center gap-3">
                            <span
                                className={`font-bold ${t.amount < 0 ? 'text-pink-400' : 'text-teal-400'}`}>{t.amount < 0 ? '-' : '+'}₺{Math.abs(t.amount)}</span>
                            <button onClick={() => deleteTransaction(t.id)}
                                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-200 transition-opacity px-2">✕
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};