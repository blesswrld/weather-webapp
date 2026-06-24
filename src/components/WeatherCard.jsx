import { useState } from "react";

const getUvStatus = (uv) => {
    if (uv <= 2) return { text: "Низкий", color: "#4ade80" };
    if (uv <= 5) return { text: "Средний", color: "#facc15" };
    if (uv <= 7) return { text: "Высокий", color: "#f97316" };
    return { text: "Экстрим", color: "#ef4444" };
};

const getAqiStatus = (aqi) => {
    if (aqi <= 20) return { text: "Отлично", color: "#4ade80" };
    if (aqi <= 40) return { text: "Хорошо", color: "#a3e635" };
    if (aqi <= 60) return { text: "Умеренно", color: "#facc15" };
    if (aqi <= 80) return { text: "Плохо", color: "#f97316" };
    return { text: "Опасно", color: "#ef4444" };
};

export default function WeatherCard({
    city,
    country,
    weather,
    isLoading,
    errorMsg,
    onSearch,
    onOpenMenu,
    isFavorite,
    onToggleFavorite,
}) {
    const [searchInput, setSearchInput] = useState("");
    const [activeTab, setActiveTab] = useState("main");
    const handleKeyDown = (e) => {
        if (e.key === "Enter" && searchInput.trim() !== "") {
            onSearch(searchInput);
            setSearchInput("");
        }
    };

    const uvStatus = getUvStatus(weather.uv);
    const aqiStatus = getAqiStatus(weather.aqi);

    return (
        <div
            style={{
                position: "absolute",
                top: "50%",
                right: "10%",
                transform: "translateY(-50%)",
                zIndex: 2,
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "24px",
                padding: "32px",
                color: "white",
                fontFamily: "system-ui, -apple-system, sans-serif",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
                width: "340px",
                transition: "opacity 0.3s",
                opacity: isLoading ? 0.6 : 1,
            }}
        >
            <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                <button
                    onClick={onOpenMenu}
                    style={{
                        background: "rgba(0, 0, 0, 0.3)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        borderRadius: "8px",
                        color: "white",
                        padding: "0 14px",
                        cursor: "pointer",
                        fontSize: "18px",
                        transition: "background 0.2s",
                    }}
                    onMouseOver={(e) =>
                        (e.target.style.background = "rgba(255, 255, 255, 0.1)")
                    }
                    onMouseOut={(e) =>
                        (e.target.style.background = "rgba(0, 0, 0, 0.3)")
                    }
                >
                    ☰
                </button>

                <input
                    type="text"
                    placeholder="Город и Enter..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{
                        flex: 1,
                        padding: "10px 12px",
                        background: "rgba(0, 0, 0, 0.3)",
                        border: errorMsg
                            ? "1px solid #ff4444"
                            : "1px solid rgba(255, 255, 255, 0.3)",
                        borderRadius: "8px",
                        color: "white",
                        outline: "none",
                        fontSize: "14px",
                    }}
                />
            </div>

            {errorMsg && (
                <div
                    style={{
                        color: "#ff8888",
                        fontSize: "12px",
                        marginBottom: "16px",
                        textAlign: "center",
                    }}
                >
                    {errorMsg}
                </div>
            )}

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                }}
            >
                <div>
                    <h3
                        style={{
                            margin: "0 0 4px 0",
                            fontSize: "16px",
                            fontWeight: "400",
                            opacity: 0.8,
                        }}
                    >
                        г. {city} {country && `(${country})`}
                    </h3>
                    <p style={{ margin: 0, fontSize: "14px", opacity: 0.6 }}>
                        {weather.condition}
                    </p>
                </div>

                <button
                    onClick={() => onToggleFavorite(city)}
                    style={{
                        background: "transparent",
                        border: "none",
                        fontSize: "24px",
                        cursor: "pointer",
                        padding: "4px",
                        transition: "transform 0.2s",
                        filter: isFavorite
                            ? "drop-shadow(0 0 8px rgba(255, 50, 50, 0.5))"
                            : "none",
                    }}
                    onMouseOver={(e) =>
                        (e.target.style.transform = "scale(1.2)")
                    }
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                    title={
                        isFavorite
                            ? "Убрать из избранного"
                            : "Добавить в избранное"
                    }
                >
                    {isFavorite ? "❤️" : "🤍"}
                </button>
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "24px",
                    background: "rgba(0,0,0,0.2)",
                    padding: "4px",
                    borderRadius: "12px",
                }}
            >
                <button
                    onClick={() => setActiveTab("main")}
                    style={{
                        flex: 1,
                        padding: "8px",
                        borderRadius: "8px",
                        border: "none",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "all 0.2s",
                        background:
                            activeTab === "main"
                                ? "rgba(255,255,255,0.2)"
                                : "transparent",
                        fontWeight: activeTab === "main" ? "500" : "400",
                    }}
                >
                    Прогноз
                </button>
                <button
                    onClick={() => setActiveTab("details")}
                    style={{
                        flex: 1,
                        padding: "8px",
                        borderRadius: "8px",
                        border: "none",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "all 0.2s",
                        background:
                            activeTab === "details"
                                ? "rgba(255,255,255,0.2)"
                                : "transparent",
                        fontWeight: activeTab === "details" ? "500" : "400",
                    }}
                >
                    Экология
                </button>
            </div>

            {activeTab === "main" && (
                <>
                    <h1
                        style={{
                            margin: "0 0 16px 0",
                            fontSize: "64px",
                            fontWeight: "200",
                        }}
                    >
                        {weather.temp > 0 ? `+${weather.temp}` : weather.temp}°C
                    </h1>
                    <p
                        style={{
                            margin: "0 0 24px 0",
                            fontSize: "14px",
                            opacity: 0.7,
                        }}
                    >
                        Влажность: {weather.humidity}% &nbsp;&nbsp; Ветер:{" "}
                        {weather.wind} м/с {weather.windDir}
                    </p>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            borderTop: "1px solid rgba(255,255,255,0.1)",
                            paddingTop: "16px",
                        }}
                    >
                        {weather.forecast.map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    textAlign: "center",
                                    minWidth: "35px",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: "12px",
                                        marginBottom: "8px",
                                        opacity: 0.8,
                                    }}
                                >
                                    {item.day}
                                </div>
                                <div
                                    style={{
                                        fontSize: "18px",
                                        marginBottom: "4px",
                                    }}
                                >
                                    {item.emoji}
                                </div>
                                <div style={{ fontSize: "12px", opacity: 0.6 }}>
                                    {item.temp > 0
                                        ? `+${item.temp}`
                                        : item.temp}
                                    °
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {activeTab === "details" && (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                    }}
                >
                    <div
                        style={{
                            background: "rgba(0,0,0,0.2)",
                            padding: "16px",
                            borderRadius: "12px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "12px",
                                opacity: 0.7,
                                marginBottom: "8px",
                            }}
                        >
                            УФ Индекс
                        </div>
                        <div
                            style={{
                                fontSize: "24px",
                                fontWeight: "300",
                                marginBottom: "4px",
                            }}
                        >
                            {weather.uv}
                        </div>
                        <div
                            style={{ fontSize: "12px", color: uvStatus.color }}
                        >
                            {uvStatus.text}
                        </div>
                    </div>

                    <div
                        style={{
                            background: "rgba(0,0,0,0.2)",
                            padding: "16px",
                            borderRadius: "12px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "12px",
                                opacity: 0.7,
                                marginBottom: "8px",
                            }}
                        >
                            Воздух (AQI)
                        </div>
                        <div
                            style={{
                                fontSize: "24px",
                                fontWeight: "300",
                                marginBottom: "4px",
                            }}
                        >
                            {weather.aqi}
                        </div>
                        <div
                            style={{ fontSize: "12px", color: aqiStatus.color }}
                        >
                            {aqiStatus.text}
                        </div>
                    </div>

                    <div
                        style={{
                            background: "rgba(0,0,0,0.2)",
                            padding: "16px",
                            borderRadius: "12px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "12px",
                                opacity: 0.7,
                                marginBottom: "8px",
                            }}
                        >
                            Давление
                        </div>
                        <div
                            style={{
                                fontSize: "20px",
                                fontWeight: "300",
                                marginBottom: "4px",
                            }}
                        >
                            {weather.pressure}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.6 }}>
                            мм рт. ст.
                        </div>
                    </div>

                    <div
                        style={{
                            background: "rgba(0,0,0,0.2)",
                            padding: "16px",
                            borderRadius: "12px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "12px",
                                opacity: 0.7,
                                marginBottom: "8px",
                            }}
                        >
                            Видимость
                        </div>
                        <div
                            style={{
                                fontSize: "20px",
                                fontWeight: "300",
                                marginBottom: "4px",
                            }}
                        >
                            {weather.visibility}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.6 }}>
                            километров
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
