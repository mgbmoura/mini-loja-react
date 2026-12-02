import styles from './Skeleton.module.css';

export function Skeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.box} ${styles.media}`} />
      <div className={`${styles.box} ${styles.line}`} />
      <div className={`${styles.box} ${styles.line} ${styles.short}`} />
      <div className={`${styles.box} ${styles.price}`} />
      <div className={styles.actions}>
        <div className={`${styles.box} ${styles.btn}`} />
        <div className={`${styles.box} ${styles.btn}`} />
      </div>
    </div>
  );
}
