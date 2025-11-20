"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Tag, Check, X } from 'lucide-react';
import { useAuth } from '../../lib/auth-context';
import Header from '../../components/Header';
import Button from '../../components/Button';
import Input from '../../components/Input';
import styles from './page.module.css';

const categories = [
    { id: 'food', name: 'Food & Drink', color: '#ef4444' },
    { id: 'transport', name: 'Transport', color: '#3b82f6' },
    { id: 'shopping', name: 'Shopping', color: '#ec4899' },
    { id: 'entertainment', name: 'Entertainment', color: '#8b5cf6' },
    { id: 'bills', name: 'Bills', color: '#f59e0b' },
    { id: 'health', name: 'Health', color: '#10b981' },
];

export default function AddExpense() {
    const router = useRouter();
    const { user, session } = useAuth();
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [note, setNote] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!amount || !category) return;

        setLoading(true);
        try {
            const res = await fetch('/api/expenses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${session?.access_token}`
                },
                body: JSON.stringify({
                    amount: parseFloat(amount),
                    category,
                    note,
                    date,
                    type: 'manual'
                })
            });

            if (!res.ok) throw new Error('Failed to add expense');

            router.push('/');
        } catch (err) {
            console.error('Error adding expense:', err);
            alert('Failed to add expense');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.main}>
            <Header
                title="Add Expense"
                rightAction={
                    <Button variant="ghost" onClick={() => router.back()}>
                        <X size={24} />
                    </Button>
                }
            />

            <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.form}
                onSubmit={handleSubmit}
            >
                <div className={styles.amountWrapper}>
                    <span className={styles.currency}>$</span>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className={styles.amountInput}
                        autoFocus
                    />
                </div>

                <div className={styles.section}>
                    <label className={styles.label}><Tag size={16} /> Category</label>
                    <div className={styles.categoryGrid}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                type="button"
                                className={`${styles.categoryChip} ${category === cat.id ? styles.activeChip : ''}`}
                                onClick={() => setCategory(cat.id)}
                                style={{ '--chip-color': cat.color }}
                            >
                                {category === cat.id && <Check size={14} />}
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <Input
                        label="Date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className={styles.section}>
                    <Input
                        label="Note (Optional)"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>

                <Button type="submit" className={styles.submitButton} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Expense'}
                </Button>
            </motion.form>
        </main>
    );
}
