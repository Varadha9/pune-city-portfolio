import { useEffect, useState } from 'react';

const timeFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit',
});
const hourFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23',
});

export default function usePuneClock(active = true) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!active) return;
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [active]);

  const hour = Number(hourFormat.format(now));
  return {
    puneTime: timeFormat.format(now),
    puneIcon: hour >= 6 && hour < 18 ? '☀' : '☾',
  };
}
