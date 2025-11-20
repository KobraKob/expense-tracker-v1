"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, PieChart, Settings } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={`${styles.navItem} ${isActive('/') ? styles.active : ''}`}>
                <Home size={24} />
                <span className={styles.label}>Home</span>
            </Link>

            <Link href="/analytics" className={`${styles.navItem} ${isActive('/analytics') ? styles.active : ''}`}>
                <PieChart size={24} />
                <span className={styles.label}>Analytics</span>
            </Link>

            <Link href="/add-expense" className={styles.addButton}>
                <PlusCircle size={32} color="#fff" />
            </Link>

            <Link href="/sync" className={`${styles.navItem} ${isActive('/sync') ? styles.active : ''}`}>
                {/* Using a different icon for sync/transactions if needed, or just list */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                </svg>
                <span className={styles.label}>Sync</span>
            </Link>

            <Link href="/settings" className={`${styles.navItem} ${isActive('/settings') ? styles.active : ''}`}>
                <Settings size={24} />
                <span className={styles.label}>Settings</span>
            </Link>
        </nav>
    );
}
