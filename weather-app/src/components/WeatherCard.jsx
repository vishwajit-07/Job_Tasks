import { WiHumidity, WiThermometer } from "react-icons/wi";

export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="bg-gradient-to-b from-blue-400 to-blue-600 text-white rounded-3xl p-6 w-full max-w-md mx-auto mt-6 shadow-xl">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{data.name}</h2>
        <p className="text-4xl">{Math.round(data.main.temp)}°C</p>
      </div>

      {/* ✅ Show date */}
      <p className="text-lg mt-1">
        {new Date(data.dt * 1000).toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      </p>

      {/* ✅ Show colored OpenWeather icon */}
      <div className="flex flex-col items-center mt-3">
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          alt={data.weather[0].description}
          className="w-20 h-20"
        />
        <p className="text-xl mt-2">{data.weather[0].main}</p>
      </div>

      <div className="flex justify-between mt-4 text-sm">
        <p className="flex items-center gap-1">
          <WiThermometer /> Temp: {Math.round(data.main.temp)}°C
        </p>
        <p className="flex items-center gap-1">
          <WiHumidity /> Humidity: {data.main.humidity}%
        </p>
      </div>
    </div>
  );
}
