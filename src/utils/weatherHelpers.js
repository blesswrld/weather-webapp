export function getWeatherInfo(code) {
    if (code === 0) return { text: "Ясно", type: "clear", emoji: "☀️" };
    if (code === 1)
        return { text: "В основном ясно", type: "clouds", emoji: "🌤️" };
    if (code === 2)
        return { text: "Переменная облачность", type: "clouds", emoji: "⛅" };
    if (code === 3) return { text: "Пасмурно", type: "clouds", emoji: "☁️" };
    if (code === 45 || code === 48)
        return { text: "Туман", type: "clouds", emoji: "🌫️" };
    if (code >= 51 && code <= 57)
        return { text: "Морось", type: "rain", emoji: "💧" };
    if (code >= 61 && code <= 67)
        return { text: "Дождь", type: "rain", emoji: "🌧️" };
    if (code >= 71 && code <= 77)
        return { text: "Снег", type: "snow", emoji: "❄️" };
    if (code >= 80 && code <= 82)
        return { text: "Сильный ливень", type: "rain", emoji: "🌦️" };
    if (code === 85 || code === 86)
        return { text: "Снегопад", type: "snow", emoji: "🌨️" };
    if (code >= 95) return { text: "Гроза", type: "storm", emoji: "⛈️" };

    return { text: "Неизвестно", type: "clouds", emoji: "❓" };
}

export function getWindDir(degree) {
    const dirs = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];
    return dirs[Math.round(degree / 45) % 8];
}
