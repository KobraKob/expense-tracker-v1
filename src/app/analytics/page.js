"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth-context';
import { useCurrency } from '../../lib/currency-context';
import Header from '../../components/Header';
import Card from '../../components/Card';
import BarChart from '../../components/BarChart';
import DonutChart from '../../components/DonutChart';
import styles from './page.module.css';
import { Lightbulb, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Analytics() {
    const { user, session } = useAuth();
    const { formatAmount } = useCurrency();
    const [expenses, setExpenses] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeRange, setTimeRange] = useState('week');

    const weeklyData = [
        { name: 'Mon', value: 120 },
        { name: 'Tue', value: 200 },
        { name: 'Wed', value: 150 },
        { name: 'Thu', value: 80 },
        { name: 'Fri', value: 250 },
        { name: 'Sat', value: 300 },
        { name: 'Sun', value: 180 },
    ];

    useEffect(() => {
        if (!user || !session) return;

        const fetchData = async () => {
            try {
                const res = await fetch(`/api/expenses`, {
                    headers: { 'Authorization': `Bearer ${session.access_token}` }
                });
                if (!res.ok) throw new Error('Failed to fetch data');

                const data = await res.json();
                setExpenses(data || []);

                // Process data for charts
                const catMap = {};
                data.forEach(tx => {
                    if (catMap[tx.category]) {
                        catMap[tx.category] += tx.amount;
                    } else {
                        catMap[tx.category] = tx.amount;
                    }
                });

                const processedCatData = Object.keys(catMap).map(key => ({
                    name: key.charAt(0).toUpperCase() + key.slice(1),
                    value: catMap[key]
                }));

                setCategoryData(processedCatData);

            } catch (err) {
                console.error('Error fetching analytics:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, session]);

    return (
        <main className={styles.main}>
            <Header title="Analytics" subtitle="Financial Insights" />

            <div className={styles.controls}>
                <button
                    className={`${styles.controlBtn} ${timeRange === 'week' ? styles.active : ''}`}
                    onClick={() => setTimeRange('week')}
                >
                    Week
                </button>
                <button
                    className={`${styles.controlBtn} ${timeRange === 'month' ? styles.active : ''}`}
                    onClick={() => setTimeRange('month')}
                >
                    Month
                </button>
                <button
                    className={`${styles.controlBtn} ${timeRange === 'year' ? styles.active : ''}`}
                    onClick={() => setTimeRange('year')}
                >
                    Year
                </button>
            </div>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Spending Overview</h3>
                <div className={styles.chartContainer}>
                    <BarChart data={weeklyData} />
                </div>
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Category Breakdown</h3>
                <div className={styles.chartContainer}>
                    {loading ? <p>Loading...</p> : <DonutChart data={categoryData} />}
                </div>
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Smart Insights</h3>
                <div className={styles.insightsGrid}>
                    <Card className={styles.insightCard}>
                        <div className={styles.insightIcon} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
                            <AlertTriangle size={20} />
                        </div>
                        <div>
                            <h4>Unusual Spending</h4>
                            <p>Your food spending is 20% higher than last week.</p>
                        </div>
                    </Card>
                    <Card className={styles.insightCard}>
                        <div className={styles.insightIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                            <Lightbulb size={20} />
                        </div>
                        <div>
                            <h4>Saving Tip</h4>
                            <p>You could save $50/mo by cooking at home more often.</p>
                        </div>
                    </Card>
                    <Card className={styles.insightCard}>
                        <div className={styles.insightIcon} style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <h4>On Track</h4>
                            <p>You are within your monthly budget for Transport.</p>
                        </div>
                    </Card>
                </div>
            </section>
        </main>
    );
}
