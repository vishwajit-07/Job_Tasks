export default function ForecastCard({ forecast }) {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 text-center shadow-md">
      <p className="font-semibold">
        {new Date(forecast.dt * 1000).toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      </p>

      {/* ✅ Colored icon */}
      <img
        src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
        alt={forecast.weather[0].description}
        className="w-14 h-14 mx-auto"
      />

      <p className="text-lg font-bold">{Math.round(forecast.main.temp)}°C</p>
      <p>{forecast.weather[0].main}</p>
    </div>
  );
}
