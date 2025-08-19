'use client';

import {useEffect, useState} from 'react';


function formatTime(n: number) {
  return n.toString().padStart(2, '0');
}


export default function FlipClock() {
  const [time, setTime] = useState(new Date());
  const [prevTime, setPrevTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const formatted = `${now.getHours()}${now.getMinutes()}${now.getSeconds()}`;
      setPrevTime(formatted);
      setTime(now);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = formatTime(time.getHours());
  const minutes = formatTime(time.getMinutes());
  const seconds = formatTime(time.getSeconds());

  return (
    <div className="h-full flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">🕒 현재 시간</h2>
      <div className="card w-full flex justify-center gap-4 text-[6rem] tracking-widest bg-white rounded-md shadow-md p-6 animate-flip-in">
        <TimeDigit value={hours} />
        <span>:</span>
        <TimeDigit value={minutes} />
        <span>:</span>
        <TimeDigit value={seconds} />
      </div>
    </div>
  );
}

function TimeDigit({ value }: { value: string }) {
  return (
    <div className={`card w-full flex justify-center gap-4 text-[6rem] tracking-widest bg-white rounded-2xl shadow-xl p-6 animate-flip-in`}>
      {value}
    </div>
  );
}
