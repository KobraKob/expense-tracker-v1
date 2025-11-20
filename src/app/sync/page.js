"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, RefreshCw, CheckCircle, AlertCircle, ArrowDownLeft } from 'lucide-react';
import Header from '../../components/Header';
import Card from '../../components/Card';
import Button from '../../components/Button';
import styles from './page.module.css';

const initialAccounts = [
    { id: 1, name: 'Google Pay', connected: true, lastSync: 'Just now', color: '#4285F4' },
    { id: 2, name: 'PhonePe', connected: true, lastSync: '2 hours ago', color: '#5f259f' },
    { id: 3, name: 'Paytm', connected: false, lastSync: null, color: '#00baf2' },
];

const syncedTransactions = [
    { id: 101, title: 'Uber Ride', amount: -14.50, date: 'Today, 9:00 AM', source: 'Google Pay' },
    { id: 102, title: 'Spotify Premium', amount: -9.99, date: 'Yesterday', source: 'PhonePe' },
    { id: 103, title: 'Grocery Store', amount: -45.20, date: 'Yesterday', source: 'Google Pay' },
];

export default function Sync() {
    const [accounts, setAccounts] = useState(initialAccounts);
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            setAccounts(accounts.map(acc =>
                acc.connected ? { ...acc, lastSync: 'Just now' } : acc
            ));
        }, 2000);
    };

    const toggleConnection = (id) => {
        setAccounts(accounts.map(acc =>
            acc.id === id ? { ...acc, connected: !acc.connected } : acc
        ));
    };

    return (
        <main className={styles.main}>
            <Header title="Sync" subtitle="Manage your payment integrations" />

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h3>Linked Accounts</h3>
                    <Button variant="ghost" onClick={handleSync} disabled={isSyncing}>
                        <RefreshCw size={20} className={isSyncing ? styles.spin : ''} />
                    </Button>
                </div>

                <div className={styles.accountGrid}>
                    {accounts.map(acc => (
                        <Card key={acc.id} className={styles.accountCard}>
                            <div className={styles.accountHeader}>
                                <div className={styles.iconWrapper} style={{ background: acc.color }}>
                                    <Smartphone size={20} color="#fff" />
                                </div>
                                <div className={styles.accountInfo}>
                                    <h4>{acc.name}</h4>
                                    <p className={acc.connected ? styles.connected : styles.disconnected}>
                                        {acc.connected ? 'Connected' : 'Disconnected'}
                                    </p>
                                </div>
                                <div className={styles.toggleWrapper}>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            checked={acc.connected}
                                            onChange={() => toggleConnection(acc.id)}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>
                            </div>
                            {acc.connected && (
                                <div className={styles.syncStatus}>
                                    <CheckCircle size={12} /> Synced: {acc.lastSync}
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h3>Recently Imported</h3>
                <div className={styles.transactionList}>
                    {syncedTransactions.map(tx => (
                        <motion.div
                            key={tx.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={styles.transactionItem}
                        >
                            <div className={styles.txIcon}>
                                <ArrowDownLeft size={20} />
                            </div>
                            <div className={styles.txInfo}>
                                <p className={styles.txTitle}>{tx.title}</p>
                                <p className={styles.txSource}>{tx.source} • {tx.date}</p>
                            </div>
                            <p className={styles.txAmount}>${Math.abs(tx.amount).toFixed(2)}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </main>
    );
}
