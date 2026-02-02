import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BalanceCard } from './components/BalanceCard';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { useTransactions } from './hooks/useTransactions';
import { Plus, Trash2 } from 'lucide-react';

function App() {
  const {
    transactions,
    addTransaction,
    clearAll,
    balance,
    totalIncome,
    totalExpense
  } = useTransactions();

  const [isAdding, setIsAdding] = useState(false);

  return (
    <Layout>
      <BalanceCard
        balance={balance}
        income={totalIncome}
        expense={totalExpense}
      />

      <div className="flex-1 flex flex-col bg-slate-50 relative">
        <TransactionList transactions={transactions} />

        {/* Floating Action Button */}
        <div className="absolute bottom-6 right-6 z-20">
          <button
            onClick={() => setIsAdding(true)}
            className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-lg shadow-slate-900/30 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-7 h-7" />
          </button>
        </div>

        {/* Clear Data (Optional, maybe hidden or subtle) */}
        {transactions.length > 0 && (
          <div className="absolute top-0 right-4 -mt-10 z-20">
            {/* This could be placed in a settings menu later, for now maybe a subtle button somewhere? 
                 Actually, let's put it at the very bottom of the list or in a corner. 
                 For MVP, let's put it as a small text button at the bottom of the list if list is long, 
                 or maybe just top right of the balance card?
                 Let's stick to the plan: "Clear Data" functionality.
             */}
            <button
              onClick={clearAll}
              className="p-2 text-slate-400 hover:text-white transition-colors"
              title="Clear all data"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {isAdding && (
        <TransactionForm
          onAdd={addTransaction}
          onClose={() => setIsAdding(false)}
        />
      )}
    </Layout>
  );
}

export default App;
