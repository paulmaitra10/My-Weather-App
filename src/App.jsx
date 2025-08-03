import React, { useRef, useState } from 'react';

function App() {
  const [first, setfirst] = useState('');
  const [minTemp, setMinTemp] = useState('');
  const [maxTemp, setMaxTemp] = useState('');
  const [feelsLike, setFeelsLike] = useState('');
  const [humidity, setHumidity] = useState('');
  const [pressure, setPressure] = useState('');
  const [wind, setWind] = useState('');
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState('');
  const [sunrise, setSunrise] = useState('');
  const [sunset, setSunset] = useState('');

  const ref = useRef();
  let ret = {}; 

  const handleChange = async (e) => {
    try {
      let url = `https://api.openweathermap.org/data/2.5/weather?q=${e.target.value}&appid=1b6845fc3b26427c070e3df68a7a3e0f`;
      let prom = await fetch(url);
      ret = await prom.json();
      console.log(ret);
      let re = ret.main.temp;
      setMinTemp((ret.main.temp_min - 273.15).toFixed(1));
      setMaxTemp((ret.main.temp_max - 273.15).toFixed(1));
      setFeelsLike((ret.main.feels_like - 273.15).toFixed(1));
      setHumidity(ret.main.humidity);
      setPressure(ret.main.pressure);
      setWind(`${ret.wind.speed} m/s at ${ret.wind.deg}°`);
      setCondition(ret.weather[0].description);
      setLocation(`${ret.name}, ${ret.sys.country}`);
      setSunrise(new Date(ret.sys.sunrise * 1000).toLocaleTimeString());
      setSunset(new Date(ret.sys.sunset * 1000).toLocaleTimeString());
      ret = { ...ret, main: { ...ret.main, temp: re } }; // Update ret with the temperature
      let m = re - 273.15;
      setfirst(`${m.toFixed(0)}°C`);

      if (ref.current) {
        if (m < 10) ref.current.className = 'w-56 h-28 bg-slate-200 rounded-t-full mx-auto wave';
        else if (m > 10 && m < 20) ref.current.className = 'w-56 h-28 bg-slate-400 rounded-t-full mx-auto wave';
        else if (m > 20 && m < 30) ref.current.className = 'w-56 h-28 bg-blue-500 rounded-t-full mx-auto wave';
        else if (m > 30 && m < 40) ref.current.className = 'w-56 h-28 bg-yellow-500 rounded-t-full mx-auto wave';
        else if (m > 40) ref.current.className = 'w-56 h-28 bg-red-500 rounded-t-full mx-auto wave';
      }
    } catch (e) {
      console.log('City not found');
      setfirst('');
      if (ref.current) ref.current.className = '';
    }
  };

  const getWeatherIcon = (temp) => {
    if (!temp) return '🌤️';
    const numTemp = parseFloat(temp);
    if (numTemp < 0) return '❄️';
    if (numTemp < 10) return '🌧️';
    if (numTemp < 20) return '🌤️';
    if (numTemp < 30) return '☀️';
    return '🔥';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-800 mb-2">Weather Forecast</h1>
          <p className="text-indigo-600">Get real-time weather information for any city</p>
        </div>

        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Search for a city..."
            className="w-full p-4 rounded-2xl text-lg border-0 focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-lg pl-12"
            onChange={handleChange}
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-indigo-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {first && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 ease-in-out">
            <div className="bg-gradient-to-r from-indigo-500 to-blue-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">{location}</h2>
                  <p className="opacity-90 capitalize">{condition}</p>
                </div>
                <div className="text-5xl">{getWeatherIcon(first)}</div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-6xl font-light">{first}</span>
                <div ref={ref} className="transition-all duration-500 ease-in-out mt-4"></div>
              </div>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl">
                <div className="flex items-center text-blue-600 mb-2">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                  </svg>
                  <span className="font-medium">Min Temp</span>
                </div>
                <p className="text-2xl font-bold">{minTemp}°C</p>
              </div>

              <div className="bg-red-50 p-4 rounded-xl">
                <div className="flex items-center text-red-600 mb-2">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                  </svg>
                  <span className="font-medium">Max Temp</span>
                </div>
                <p className="text-2xl font-bold">{maxTemp}°C</p>
              </div>

              <div className="bg-purple-50 p-4 rounded-xl">
                <div className="flex items-center text-purple-600 mb-2">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-medium">Feels Like</span>
                </div>
                <p className="text-2xl font-bold">{feelsLike}°C</p>
              </div>

              <div className="bg-green-50 p-4 rounded-xl">
                <div className="flex items-center text-green-600 mb-2">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                  <span className="font-medium">Humidity</span>
                </div>
                <p className="text-2xl font-bold">{humidity}%</p>
              </div>
            </div>

            <div className="border-t border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Weather Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Wind</span>
                  <span className="font-medium">{wind}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pressure</span>
                  <span className="font-medium">{pressure} hPa</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunrise</span>
                  <span className="font-medium">{sunrise}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunset</span>
                  <span className="font-medium">{sunset}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {!first && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-indigo-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">Search for a city</h3>
            <p className="text-gray-500">Enter a city name above to see the current weather conditions</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;