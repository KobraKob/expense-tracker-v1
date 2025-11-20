"use client";
import { User, Bell, Shield, Moon, Download, LogOut, ChevronRight, Wallet } from 'lucide-react';
import { useAuth } from '../../lib/auth-context';
import { useCurrency, currencies } from '../../lib/currency-context';
import Header from '../../components/Header';
import Card from '../../components/Card';
import styles from './page.module.css';

const SettingItem = ({ icon, title, subtitle, action, onClick }) => (
    <div className={styles.item} onClick={onClick}>
        <div className={styles.itemLeft}>
            <div className={styles.iconWrapper}>
                {icon}
            </div>
            <div className={styles.itemInfo}>
                <p className={styles.itemTitle}>{title}</p>
                {subtitle && <p className={styles.itemSubtitle}>{subtitle}</p>}
            </div>
        </div>
        <div className={styles.itemRight}>
            {action || <ChevronRight size={20} className={styles.chevron} />}
        </div>
    </div>
);

export default function Settings() {
    const { user, signOut } = useAuth();
    const { currency, setCurrency } = useCurrency();

    const handleCurrencyChange = () => {
        const currencyKeys = Object.keys(currencies);
        const currentIndex = currencyKeys.indexOf(currency);
        const nextIndex = (currentIndex + 1) % currencyKeys.length;
        setCurrency(currencyKeys[nextIndex]);
    };

    return (
        <main className={styles.main}>
            <Header title="Settings" />

            {/* Profile Section */}
            <section className={styles.section}>
                <Card className={styles.profileCard}>
                    <div className={styles.avatar}>{user?.email?.[0].toUpperCase() || 'U'}</div>
                    <div className={styles.profileInfo}>
                        <h3>{user?.email?.split('@')[0] || 'User'}</h3>
                        <p>{user?.email || 'No email'}</p>
                    </div>
                    <button className={styles.editButton}>Edit</button>
                </Card>
            </section>

            {/* Preferences */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Preferences</h3>
                <Card className={styles.settingsCard}>
                    <SettingItem
                        icon={<Wallet size={20} />}
                        title="Currency"
                        subtitle={`Current: ${currency} (${currencies[currency].symbol})`}
                        onClick={handleCurrencyChange}
                    />
                    <SettingItem
                        icon={<Bell size={20} />}
                        title="Notifications"
                        subtitle="On"
                        action={
                            <label className={styles.switch}>
                                <input type="checkbox" defaultChecked />
                                <span className={styles.slider}></span>
                            </label>
                        }
                    />
                    <SettingItem
                        icon={<Moon size={20} />}
                        title="Dark Mode"
                        subtitle="System Default"
                    />
                </Card>
            </section>

            {/* Security & Data */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Security & Data</h3>
                <Card className={styles.settingsCard}>
                    <SettingItem
                        icon={<Shield size={20} />}
                        title="Security"
                        subtitle="Biometrics enabled"
                    />
                    <SettingItem
                        icon={<Download size={20} />}
                        title="Export Data"
                        subtitle="CSV, PDF"
                    />
                </Card>
            </section>

            {/* Logout */}
            <button className={styles.logoutButton} onClick={signOut}>
                <LogOut size={20} /> Sign Out
            </button>

            <p className={styles.version}>Version 1.0.0</p>
        </main>
    );
}
