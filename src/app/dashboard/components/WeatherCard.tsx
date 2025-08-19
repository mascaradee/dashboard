'use client';

import { useEffect, useState } from 'react';

export default function WeatherCard() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetch('/api/weather')
      .then((res) => res.json())
      .then(setWeather)
      .catch(console.error);
  }, []);

  if (!weather) return <div className="text-center text-gray-400">날씨 로딩 중...</div>;

  const { current, tomorrow } = weather;

  return (
    <div className="w-full flex flex-col items-center justify-center ">
      <h2 className="text-2xl font-bold mb-4">🌤️ 오늘의 날씨</h2>
      <div className="card-xl w-full flex p-6 justify-around rounded-md shadow-md bg-white">
        {/* 오늘 날씨 */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-xs text-gray-500 mb-1">오늘</div>
          <img
            src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
            alt="오늘 날씨"
            className="w-30 h-30"
          />
          <div className="text-3xl font-bold text-blue-600">
            {Math.round(current.main.temp)}°
          </div>
        </div>

        {/* 내일 날씨 */}
        {tomorrow && (
          <div className="flex flex-col items-center justify-center">
            <div className="text-xs text-gray-500 mb-1">내일</div>
            <img
              src={`https://openweathermap.org/img/wn/${tomorrow.weather[0].icon}@2x.png`}
              alt="내일 날씨"
              className="w-30 h-30"
            />
            <div className="text-3xl font-bold text-blue-600">
              {Math.round(tomorrow.main.temp)}°
            </div>
          </div>
        )}
      </div>
    </div>


    //
    // <div className="h-full bg-white rounded-2xl shadow-2xl flex items-center justify-around border border-gray-200 animate-fade-in">
    //   {/* 오늘 날씨 */}
    //   <div className="flex flex-col items-center justify-center">
    //     <div className="text-xs text-gray-500 mb-1">오늘</div>
    //     <img
    //       src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
    //       alt="오늘 날씨"
    //       className="w-12 h-12"
    //     />
    //     <div className="text-3xl font-bold text-blue-600">
    //       {Math.round(current.main.temp)}°
    //     </div>
    //   </div>
    //
    //   {/* 내일 날씨 */}
    //   {tomorrow && (
    //     <div className="flex flex-col items-center justify-center">
    //       <div className="text-xs text-gray-500 mb-1">내일</div>
    //       <img
    //         src={`https://openweathermap.org/img/wn/${tomorrow.weather[0].icon}@2x.png`}
    //         alt="내일 날씨"
    //         className="w-12 h-12"
    //       />
    //       <div className="text-3xl font-bold text-blue-600">
    //         {Math.round(tomorrow.main.temp)}°
    //       </div>
    //     </div>
    //   )}
    // </div>
  );
}
