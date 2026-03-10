import bgSmall from "../assets/images/bg-today-small.svg"
import bgLarge from "../assets/images/bg-today-large.svg"

export default function CurrentWeather({ location, current, currentUnits, weatherCodeMap }) {
    const city = location.name || "Unknown Location";
    const country = location.country || "";
    const displayName = country ? `${city}, ${country}` : city;

    const dateOptions = { year: "numeric", month: "short", day: "numeric", weekday: "long" };
    const currDate = new Intl.DateTimeFormat("en-US", dateOptions).format(new Date());

    const iconName = weatherCodeMap[current.weather_code] || "sunny";
    const iconSrc = new URL(`../assets/images/icon-${iconName}.webp`, import.meta.url).href;

    const windUnit = currentUnits.wind_speed_10m.replace("mp/h", "mph");
    const precipUnit = currentUnits.precipitation.replace("inch", "in");

    return (
        <section className="current">
            <h2 className="visually-hidden">Current Location Temperature</h2>
            <div className="current__weather">
                <picture>
                    <source media="(min-width: 700px)" srcSet={bgLarge} />
                    <img className="current__bg" src={bgSmall} alt="" />
                </picture>
                <div className="current__location">
                    <div className="current__city">{displayName}</div>
                    <div className="current__date">{currDate}</div>
                </div>
                <div className="current__info">
                    <img className="current__icon" src={iconSrc} alt={iconName} width="120" height="120" />
                    <div className="current__temp">{Math.round(current.temperature_2m)}°</div>
                </div>
            </div>
            <div className="current__conditions">
                <div className="block current__condition">
                    <p className="current__condition-title">Feels Like</p>
                    <p className="current__condition-value">{Math.round(current.apparent_temperature)}°</p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Humidity</p>
                    <p className="current__condition-value">{current.relative_humidity_2m}%</p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Wind</p>
                    <p className="current__condition-value">{current.wind_speed_10m} {windUnit}</p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Precipitation</p>
                    <p className="current__condition-value">{current.precipitation} {precipUnit}</p>
                </div>
            </div>
        </section>
    )
}
