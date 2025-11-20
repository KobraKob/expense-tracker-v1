import styles from './Header.module.css';

export default function Header({ title, subtitle, rightAction }) {
    return (
        <header className={styles.header}>
            <div>
                <h1 className={styles.title}>{title}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
            {rightAction && <div className={styles.action}>{rightAction}</div>}
        </header>
    );
}
