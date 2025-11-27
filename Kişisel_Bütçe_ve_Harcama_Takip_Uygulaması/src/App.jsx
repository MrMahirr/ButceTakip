import {GlobalProvider} from './context/GlobalState';
import {SpaceBackground} from "./components/SpaceBackground.jsx";
import {BalanceSummary} from "./components/BalanceSummary.jsx";
import {TransactionList} from "./components/TransactionList.jsx";
import {AddTransaction} from "./components/AddTransaction.jsx";


export default function App() {
    return (
        <GlobalProvider>
            <div className="min-h-screen flex items-center justify-center p-4 font-sans relative">
                <SpaceBackground/>
                <div
                    className="w-full max-w-md bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8 relative z-20">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-black tracking-widest text-white/90">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">COSMIC WALLET</span>
                        </h2>
                    </div>
                    <BalanceSummary/>
                    <TransactionList/>
                    <AddTransaction/>
                </div>

            </div>
        </GlobalProvider>
    );
}

