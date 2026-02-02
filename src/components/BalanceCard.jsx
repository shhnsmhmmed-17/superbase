import React from 'react';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export function BalanceCard({ balance, income, expense }) {
    return (
        <div className="p-6 bg-slate-900 text-white rounded-none sm:rounded-b-3xl pt-12 pb-8 shadow-xl z-10">
            <div className="text-center mb-8">
                <h2 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Current Balance</h2>
                <div className="text-5xl font-bold tracking-tight">
                    ₹{balance.toLocaleString()}
                </div>
            </div>

            <div className="flex justify-between gap-4 px-2">
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl flex-1 backdrop-blur-sm">
                    <div className="p-2 bg-emerald-500/10 rounded-full">
                        <ArrowUpCircle className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 font-medium">Income</p>
                        <p className="text-lg font-semibold text-emerald-100">+{income.toLocaleString()}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl flex-1 backdrop-blur-sm">
                    <div className="p-2 bg-rose-500/10 rounded-full">
                        <ArrowDownCircle className="w-6 h-6 text-rose-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 font-medium">Expense</p>
                        <p className="text-lg font-semibold text-rose-100">-{expense.toLocaleString()}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
