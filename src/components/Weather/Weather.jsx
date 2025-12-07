import styles from "./Weather.module.css";

export default function Weather({ city, weather }) {
  if (!city) return <p className={styles.empty}>Введите название города</p>;

  if (!weather)
    return <p className={styles.notFound}>Нет данных для этого города</p>;

  return (
    <div className={styles.card}>
      <h2>{city}</h2>
      <div className={styles.icon}>{weather.icon}</div>

      <p className={styles.temp}>{weather.temp}°C</p>
      <p>{weather.description}</p>
    </div>
  );
}
