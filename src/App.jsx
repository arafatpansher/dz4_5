import { useState } from "react";
import Search from "./components/Search/Search";
import Weather from "./components/Weather/Weather";
import List from "./components/List/List";
import { weatherData } from "./data/weatherData";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = (value) => {
    setCity(value);

    if (weatherData[value]) {
      setWeather(weatherData[value]);
      setError("");
    } else {
      setWeather(null);
      setError("Город не найден");
    }
  };

  return (
    <div className="app">
      <Search onSearch={handleSearch} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Weather city={city} weather={weather} />

      {/* Список всех доступных городов */}
      <List data={weatherData} />
    </div>
  );
}

export default App;
