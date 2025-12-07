import styles from "./List.module.css";

export default function List({ data }) {
  return (
    <div className={styles.list}>
      <h3>Доступные города:</h3>

      <ul>
        {Object.keys(data).map((city) => (
          <li key={city}>
            {city} — {data[city].icon} {data[city].temp}°C
          </li>
        ))}
      </ul>
    </div>
  );
}
