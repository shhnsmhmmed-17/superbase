import React, { useState } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { cn } from '../utils/cn';

export function TransactionForm({ onAdd, onClose }) {
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [type, setType] = useState('expense'); // Default to expense as it's more frequent? Or income? Let's default expense.

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount) return;

        onAdd(amount, type, note);
        setAmount('');
        setNote('');
        onClose();
    };

    return (
        <div className="absolute inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="p-4 flex justify-between items-center border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-800">New Transaction</h2>
                <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
                    <X className="w-5 h-5 text-slate-600" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 p-6 flex flex-col gap-6">

                {/* Type Toggles */}
                <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100 rounded-xl">
                    <button
                        type="button"
                        onClick={() => setType('expense')}
                        className={cn(
                            "flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200",
                            type === 'expense'
                                ? "bg-white text-rose-600 shadow-sm ring-1 ring-slate-200"
                                : "text-slate-500 hover:text-slate-700"
                        )}
                    >
                        <Minus className="w-4 h-4" /> Expense
                    </button>
                    <button
                        type="button"
                        onClick={() => setType('income')}
                        className={cn(
                            "flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200",
                            type === 'income'
                                ? "bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200"
                                : "text-slate-500 hover:text-slate-700"
                        )}
                    >
                        <Plus className="w-4 h-4" /> Income
                    </button>
                </div>

                {/* Amount Input */}
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Amount</label>
                    <div className="relative">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-bold text-slate-400">₹</span>
                        <input
                            type="number"
                            inputMode="decimal"
                            placeholder="0"
                            autoFocus
                            className="w-full pl-8 py-2 text-4xl font-bold text-slate-800 placeholder:text-slate-200 border-none bg-transparent focus:ring-0 p-0"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                </div>

                {/* Note Input */}
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Note (Optional)</label>
                    <input
                        type="text"
                        placeholder="What was this for?"
                        className="w-full py-4 text-lg border-b border-slate-200 bg-transparent focus:border-slate-800 transition-colors placeholder:text-slate-400"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>

                <div className="flex-1"></div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={!amount}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-900/10"
                >
                    Add {type === 'income' ? 'Income' : 'Expense'}
                </button>
            </form>
        </div>
    );
}
