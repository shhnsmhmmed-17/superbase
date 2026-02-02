import React from 'react';
import { Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

export function TransactionList({ transactions }) {
    if (transactions.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">💸</span>
                </div>
                <p className="text-lg font-medium text-slate-600">No transactions yet</p>
                <p className="text-sm">Tap the + button to add one.</p>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">History</h3>

            {transactions.map((t) => (
                <div
                    key={t.id}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between group active:scale-[0.99] transition-transform"
                >
                    <div className="flex flex-col">
                        <span className="font-medium text-slate-800 text-base">
                            {t.note || (t.type === 'income' ? 'Income' : 'Expense')}
                        </span>
                        <span className="text-xs text-slate-400">
                            {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>

                    <div className={cn(
                        "font-bold text-lg",
                        t.type === 'income' ? "text-emerald-600" : "text-slate-900"
                    )}>
                        {t.type === 'income' ? '+' : '-'} ₹{t.amount.toLocaleString()}
                    </div>
                </div>
            ))}
        </div>
    );
}
