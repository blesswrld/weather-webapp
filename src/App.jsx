import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import RainBackground from "./components/RainBackground";
import WeatherCard from "./components/WeatherCard";
import SideMenu from "./components/SideMenu";
import { getWeatherInfo, getWindDir } from "./utils/weatherHelpers";

export default function App() {
    const [city, setCity] = useState("Нью-Йорк");
    const [country, setCountry] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("weather-favorites");
        return saved ? JSON.parse(saved) : [];
    });

    const [weather, setWeather] = useState({
        temp: 0,
        condition: "Загрузка...",
        type: "clear",
        humidity: 0,
        wind: 0,
        windDir: "-",
        pressure: 0,
        visibility: 0,
        aqi: 0,
        uv: 0,
        forecast: Array(5).fill({ day: "-", temp: 0, emoji: "⏳" }),
    });

    useEffect(() => {
        localStorage.setItem("weather-favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (cityName) => {
        setFavorites((prev) =>
            prev.includes(cityName)
                ? prev.filter((c) => c !== cityName)
                : [...prev, cityName],
        );
    };

    const fetchWeather = async (cityName) => {
        await Promise.resolve();
        setIsLoading(true);
        setErrorMsg(null);
        try {
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=5&language=ru&format=json`;
            const geoRes = await fetch(geoUrl);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                setErrorMsg("Город не найден");
                setIsLoading(false);
                return;
            }

            const bestMatch = geoData.results[0];
            setCity(bestMatch.name);
            setCountry(bestMatch.country_code);

            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${bestMatch.latitude}&longitude=${bestMatch.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility&daily=weather_code,temperature_2m_max&timezone=auto`;
            const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${bestMatch.latitude}&longitude=${bestMatch.longitude}&current=european_aqi,uv_index&timezone=auto`;

            const [weatherRes, aqiRes] = await Promise.all([
                fetch(weatherUrl),
                fetch(aqiUrl).catch(() => null),
            ]);

            const weatherData = await weatherRes.json();
            const aqiData = aqiRes ? await aqiRes.json() : null;

            if (!weatherData.current || !weatherData.daily) {
                throw new Error("Нет данных");
            }

            const currentCode = weatherData.current.weather_code;
            const info = getWeatherInfo(currentCode);

            const newForecast = [];
            for (let i = 1; i <= 5; i++) {
                if (weatherData.daily.time[i]) {
                    const date = new Date(weatherData.daily.time[i]);
                    const dayName = date
                        .toLocaleDateString("ru-RU", { weekday: "short" })
                        .toUpperCase();
                    const code = weatherData.daily.weather_code[i];
                    newForecast.push({
                        day: dayName,
                        temp: Math.round(
                            weatherData.daily.temperature_2m_max[i],
                        ),
                        emoji: getWeatherInfo(code).emoji,
                    });
                }
            }

            setWeather({
                temp: Math.round(weatherData.current.temperature_2m),
                condition: info.text,
                type: info.type,
                humidity: Math.round(weatherData.current.relative_humidity_2m),
                wind: Math.round(weatherData.current.wind_speed_10m / 3.6),
                windDir: getWindDir(weatherData.current.wind_direction_10m),
                pressure: Math.round(
                    weatherData.current.surface_pressure * 0.75006,
                ),
                visibility: (weatherData.current.visibility / 1000).toFixed(1),
                aqi: aqiData?.current?.european_aqi
                    ? Math.round(aqiData.current.european_aqi)
                    : 0,
                uv: aqiData?.current?.uv_index
                    ? aqiData.current.uv_index.toFixed(1)
                    : 0,
                forecast: newForecast,
            });
        } catch (err) {
            console.error(err);
            setErrorMsg("Ошибка сервера");
        }
        setIsLoading(false);
    };

    useEffect(() => {
        const initialCity = favorites.length > 0 ? favorites[0] : "Нью-Йорк";
        // eslint-disable-next-line
        fetchWeather(initialCity);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isCurrentCityFavorite = favorites.includes(city);

    return (
        <div
            style={{
                position: "relative",
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
                backgroundColor: "#000",
            }}
        >
            <SideMenu
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
                onSelectCity={fetchWeather}
                favorites={favorites}
                onRemoveFavorite={toggleFavorite}
            />

            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 1,
                }}
            >
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <Suspense fallback={null}>
                        <RainBackground weatherType={weather.type} />
                    </Suspense>
                </Canvas>
            </div>

            <WeatherCard
                city={city}
                country={country}
                weather={weather}
                isLoading={isLoading}
                errorMsg={errorMsg}
                onSearch={fetchWeather}
                onOpenMenu={() => setIsMenuOpen(true)}
                isFavorite={isCurrentCityFavorite}
                onToggleFavorite={toggleFavorite}
            />
        </div>
    );
}
