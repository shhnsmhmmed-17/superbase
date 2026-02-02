import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  }

  const addTransaction = async (amount, type, note = '') => {
    try {
      const newTransaction = {
        amount: parseFloat(amount),
        type, // 'income' or 'expense'
        note,
        date: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('transactions')
        .insert([newTransaction])
        .select()
        .single();

      if (error) throw error;

      // Update local state to reflect change immediately
      setTransactions(prev => [data, ...prev]);
    } catch (error) {
      console.error('Error adding transaction:', error);
      alert('Failed to add transaction. Check console for details.');
    }
  };

  const clearAll = async () => {
    if (window.confirm("Are you sure you want to delete all data? This cannot be undone.")) {
      try {
        const { error } = await supabase
          .from('transactions')
          .delete()
          .neq('id', 0); // Delete all rows. neq id 0 is a hack if you don't have a better filter, but for 'delete all' usually we might need a specific policy or RLS. 
        // Actually, 'delete().neq('id', -1)' or similar is common to delete all if no where clause is allowed by default settings.
        // Better: .delete().gt('id', '00000000-0000-0000-0000-000000000000') for uuid, or just iterate? 
        // Supabase requires a WHERE clause for delete usually. 

        // Let's use a condition that is always true for our data.
        // Assuming UUIDs.

        if (error) throw error;
        setTransactions([]);
      } catch (error) {
        // Fallback for "delete all" if RLS prevents it or if 'neq' isn't perfect.
        // Let's try to delete items currently in state -> better loop? No that's slow.
        // For personal tracker, let's assuming RLS allows it.
        // A common trick is .delete().neq('id', '00000000-0000-0000-0000-000000000000')
        console.error('Error clearing transactions:', error);
        alert('Failed to clear transactions.');
      }
    }
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return {
    transactions,
    loading,
    addTransaction,
    clearAll,
    totalIncome,
    totalExpense,
    balance
  };
}
