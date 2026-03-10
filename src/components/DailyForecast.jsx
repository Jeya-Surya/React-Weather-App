export default function DailyForecast({ daily, weatherCodeMap }) {
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(daily.time[i]);
        const dayOfWeek = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
        const weatherCodeName = weatherCodeMap[daily.weather_code[i]] || "sunny";
        const iconSrc = new URL(`../assets/images/icon-${weatherCodeName}.webp`, import.meta.url).href;
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);

        days.push(
            <div key={i} className="block daily__day">
                <p className="daily__day-title">{dayOfWeek}</p>
                <img className="daily__day-icon" src={iconSrc} alt={weatherCodeName} width="60" height="60" />
                <div className="daily__day-temps">
                    <p className="daily__day-high">{maxTemp}°</p>
                    <p className="daily__day-low">{minTemp}°</p>
                </div>
            </div>
        );
    }

    return (
        <section className="daily">
            <h2 className="section__title daily__title">Daily forecast</h2>
            <div className="daily__forecast">
                {days}
            </div>
        </section>
    )
}
