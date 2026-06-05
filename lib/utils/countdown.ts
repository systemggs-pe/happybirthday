export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};

export function getCountdownParts(targetDate: string | Date, nowDate: string | Date = new Date()): CountdownParts {
  const target = new Date(targetDate).getTime();
  const now = new Date(nowDate).getTime();
  const total = Math.max(0, target - now);

  const secondsTotal = Math.floor(total / 1000);
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = secondsTotal % 60;

  return { days, hours, minutes, seconds, total };
}
