import mainBgImg from "../assets/images/bg-today-small.svg"

export default function Main({weatherData, loading, error}) {
    return(
        <main>
            <img src={mainBgImg} alt="" />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {weatherData && (
                <div>
                    <h2>{weatherData.city}</h2>
                    <p>Lat: {weatherData.latitude}</p>
                    <p>Lon: {weatherData.longitude}</p>
                </div>
            )}
        </main>
    )
}