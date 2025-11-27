import {useContext, useState} from "react";
import {GlobalContext} from "../context/GlobalState.jsx";

export const AddTransaction = () => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const { addTransaction } = useContext(GlobalContext);
    const onSubmit = e => { e.preventDefault(); if (!text || !amount) return; addTransaction({ id: Math.floor(Math.random() * 100000000), text, amount: +amount }); setText(''); setAmount(''); };
    return (
        <div className="relative z-10">
            <h3 className="text-blue-100 font-bold text-lg mb-4 border-b border-white/10 pb-2">Yeni İşlem</h3>
            <form onSubmit={onSubmit}>
                <div className="mb-4">
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all" placeholder="Açıklama..." />
                </div>
                <div className="mb-6">
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all" placeholder="Tutar (-/+)" />
                </div>
                <button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/30 transition-all transform active:scale-95">
                    Ekle
                </button>
            </form>
        </div>
    );
};