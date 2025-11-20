"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Shield, Smartphone, PieChart } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import styles from './page.module.css';
import { useRouter } from 'next/navigation';

const features = [
    {
        icon: <Smartphone size={48} color="#10b981" />,
        title: "Automatic Sync",
        description: "Seamlessly track transactions from Google Pay and PhonePe without manual entry."
    },
    {
        icon: <PieChart size={48} color="#d4af37" />,
        title: "Smart Analytics",
        description: "Visualize your spending habits with premium charts and personalized insights."
    },
    {
        icon: <Shield size={48} color="#3b82f6" />,
        title: "Bank-Grade Security",
        description: "Your financial data is encrypted and stored securely. Privacy first."
    }
];

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const router = useRouter();

    const handleNext = () => {
        if (step < features.length) {
            setStep(step + 1);
        } else {
            router.push('/');
        }
    };

    return (
        <main className={styles.main}>
            <div className={styles.backgroundGlow} />

            <AnimatePresence mode="wait">
                {step < features.length ? (
                    <motion.div
                        key="features"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={styles.content}
                    >
                        <div className={styles.featureCard}>
                            <motion.div
                                key={step}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className={styles.iconWrapper}
                            >
                                {features[step].icon}
                            </motion.div>
                            <motion.h2
                                key={`title-${step}`}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={styles.title}
                            >
                                {features[step].title}
                            </motion.h2>
                            <motion.p
                                key={`desc-${step}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className={styles.description}
                            >
                                {features[step].description}
                            </motion.p>

                            <div className={styles.dots}>
                                {features.map((_, i) => (
                                    <div key={i} className={`${styles.dot} ${i === step ? styles.activeDot : ''}`} />
                                ))}
                                <div className={styles.dot} /> {/* Extra dot for login step */}
                            </div>
                        </div>

                        <Button onClick={handleNext} className={styles.nextButton}>
                            Continue <ArrowRight size={20} style={{ marginLeft: 8 }} />
                        </Button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="login"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={styles.loginContainer}
                    >
                        <div className={styles.header}>
                            <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome</h1>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Sign in to manage your wealth</p>
                        </div>

                        <div className={styles.form}>
                            <Input label="Email Address" type="email" />
                            <Input label="Password" type="password" />

                            <Button onClick={() => router.push('/')} style={{ width: '100%', marginTop: '1rem' }}>
                                Sign In
                            </Button>

                            <div className={styles.divider}>
                                <span>or continue with</span>
                            </div>

                            <div className={styles.socialButtons}>
                                <Button variant="secondary" style={{ width: '100%' }}>Google</Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
