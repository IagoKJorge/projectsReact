interface CronometroProps {
  time: {
    hours: string;
    minutes: string;
    seconds: string;
  };
}

export function Cronometro({ time }: CronometroProps) {
  return (
    <span>
      {time.hours}:{time.minutes}:{time.seconds}
    </span>
  );
}