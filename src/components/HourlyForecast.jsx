import { useState, useMemo } from "react"

export default function HourlyForecast({ hourly, weatherCodeMap }) {
    const [selectedDay, setSelectedDay] = useState(0);

    const dayOptions = useMemo(() => {
        const options = [];
        const currDate = new Date();
        const dayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long" });
        for (let i = 0; i < 7; i++) {
            const d = new Date(currDate);
            d.setDate(currDate.getDate() + i);
            options.push({ value: i, label: dayFormatter.format(d) });
        }
        return options;
    }, []);

    const firstHourIndex = 24 * selectedDay;
    const hours = [];

    for (let i = firstHourIndex; i < firstHourIndex + 24; i++) {
        if (i >= hourly.time.length) break;

        const weatherCodeName = weatherCodeMap[hourly.weather_code[i]] || "sunny";
        const iconSrc = new URL(`../assets/images/icon-${weatherCodeName}.webp`, import.meta.url).href;
        const temp = Math.round(hourly.temperature_2m[i]);
        const timeString = new Date(hourly.time[i]).toLocaleString("en-US", { hour: "numeric", hour12: true });

        hours.push(
            <div key={i} className="hourly__hour">
                <img className="hourly__hour-icon" src={iconSrc} alt={weatherCodeName} width="40" height="40" />
                <p className="hourly__hour-time">{timeString}</p>
                <p className="hourly__hour-temp">{temp}°</p>
            </div>
        );
    }

    return (
        <section className="hourly">
            <div className="hourly__content">
                <div className="hourly__header">
                    <h2 className="section__title hourly__title">Hourly forecast</h2>
                    <select
                        className="dropdown hourly__select"
                        value={selectedDay}
                        onChange={(e) => setSelectedDay(parseInt(e.target.value, 10))}
                    >
                        {dayOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>
                <div className="hourly__hours">
                    {hours}
                </div>
            </div>
        </section>
    )
}
