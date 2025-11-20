"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, Bell, Plus, Home, PieChart, ArrowRight, CreditCard, Smartphone } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../lib/auth-context';
import { useCurrency } from '../lib/currency-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Chart from '../components/Chart';
import Link from 'next/link';
import styles from './page.module.css';

export default function Dashboard() {
  const { user, session } = useAuth();
  const { formatAmount } = useCurrency();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalBalance, setTotalBalance] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    if (!user || !session) return;

    const fetchData = async () => {
      try {
        const res = await fetch(`/api/dashboard`, {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch data');

        const data = await res.json();

        setTotalBalance(data.totalBalance);
        setTotalIncome(data.totalIncome);
        setTotalExpense(data.totalExpense);

        // Also fetch recent transactions
        const txRes = await fetch(`/api/expenses`, {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });
        if (txRes.ok) {
          const txData = await txRes.json();
          setExpenses(txData || []);
        }

      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // Mock data for chart
  const chartData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 600 },
    { name: 'Thu', value: 200 },
    { name: 'Fri', value: 900 },
    { name: 'Sat', value: 300 },
    { name: 'Sun', value: 500 },
  ];

  return (
    <main className={styles.main}>
      <Header
        title="Dashboard"
        subtitle={`Hello, ${user?.email?.split('@')[0] || 'User'}`}
        rightAction={
          <div className={styles.profileIcon}>
            {user?.email?.[0].toUpperCase() || 'U'}
          </div>
        }
      />

      {/* Balance Card */}
      <section className={styles.section}>
        <Card glass className={styles.balanceCard}>
          <div className={styles.balanceHeader}>
            <span>Total Balance</span>
            <Wallet size={20} className={styles.walletIcon} />
          </div>
          <h2 className={styles.balanceAmount}>{formatAmount(totalBalance)}</h2>
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statIconDown}>
                <TrendingDown size={16} />
              </div>
              <div>
                <p className={styles.statLabel}>Income</p>
                <p className={styles.statValue}>{formatAmount(totalIncome)}</p>
              </div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIconUp}>
                <TrendingUp size={16} />
              </div>
              <div>
                <p className={styles.statLabel}>Expense</p>
                <p className={styles.statValue}>{formatAmount(totalExpense)}</p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Spending Trend */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3>Spending Trend</h3>
        </div>
        <div className={styles.chartContainer}>
          <Chart data={chartData} />
        </div>
      </section>

      {/* Recent Transactions */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3>Recent Transactions</h3>
          <Link href="/analytics" className={styles.seeAll}>See All</Link>
        </div>
        <div className={styles.transactionsList}>
          {loading ? (
            <p className={styles.emptyState}>Loading...</p>
          ) : expenses.length === 0 ? (
            <p className={styles.emptyState}>No transactions yet</p>
          ) : (
            expenses.slice(0, 5).map((tx) => (
              <div key={tx.id} className={styles.transactionItem}>
                <div className={styles.txIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                  <CreditCard size={20} />
                </div>
                <div className={styles.txInfo}>
                  <p className={styles.txTitle}>{tx.category}</p>
                  <p className={styles.txDate}>{new Date(tx.date).toLocaleDateString()}</p>
                </div>
                <div className={styles.txAmount}>
                  -{formatAmount(tx.amount)}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
