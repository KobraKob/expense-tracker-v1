import styles from './Card.module.css';

export default function Card({ children, className = '', glass, ...props }) {
    return (
        <div className={`${styles.card} ${glass ? styles.glass : ''} ${className}`} {...props}>
            {children}
        </div>
    );
}
