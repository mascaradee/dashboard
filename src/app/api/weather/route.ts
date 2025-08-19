import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const city = 'Seoul';

  const currentRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=kr`
  );

  const forecastRes = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=kr`
  );

  if (!currentRes.ok || !forecastRes.ok) {
    return NextResponse.json({ error: 'Failed to fetch weather' }, { status: 500 });
  }

  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  // 내일 12:00 날씨 찾기
  const tomorrowNoon = forecast.list.find((entry: any) =>
    entry.dt_txt.includes('12:00:00') &&
    new Date(entry.dt_txt).getDate() === new Date().getDate() + 1
  );

  return NextResponse.json({
    current,
    tomorrow: tomorrowNoon,
  });
}
