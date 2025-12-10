import { useState, useEffect, useCallback } from "react";

// Interfaces para tipagem
interface FormattedTime {
  hours: string;
  minutes: string;
  seconds: string;
  total: number;
}

interface Lap {
  id: number;
  time: number;
  formatted: FormattedTime;
}

interface TimerReturn {
  // Estado atual
  time: FormattedTime;
  isRunning: boolean;
  laps: Lap[];

  // Controles
  start: () => void;
  pause: () => void;
  reset: () => void;
  addLap: () => void;
  clearLaps: () => void;

  // Setters diretos (se precisar)
  setTime: React.Dispatch<React.SetStateAction<number>>;
  setIsRunning: React.Dispatch<React.SetStateAction<boolean>>;
  setLaps: React.Dispatch<React.SetStateAction<Lap[]>>;
}

export const useTimer = (): TimerReturn => {
  const [timeInSeconds, setTimeInSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<Lap[]>([]);

  // Formata o tempo para HH:MM:SS (horas:minutos:segundos)
  const formatTime = useCallback((totalSeconds: number): FormattedTime => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    return {
      hours: hours.toString().padStart(2, "0"),
      minutes: minutes.toString().padStart(2, "0"),
      seconds: seconds.toString().padStart(2, "0"),
      total: totalSeconds,
    };
  }, []);

  // Iniciar o cronômetro
  const start = useCallback((): void => {
    setIsRunning(true);
  }, []);

  // Pausar o cronômetro
  const pause = useCallback((): void => {
    setIsRunning(false);
  }, []);

  // Resetar tudo
  const reset = useCallback((): void => {
    setTimeInSeconds(0);
    setIsRunning(false);
    setLaps([]);
  }, []);

  // Adicionar volta (Lap)
  const addLap = useCallback((): void => {
    if (timeInSeconds > 0) {
      setLaps((prevLaps) => [
        ...prevLaps,
        {
          id: Date.now(),
          time: timeInSeconds,
          formatted: formatTime(timeInSeconds),
        },
      ]);
    }
  }, [timeInSeconds, formatTime]);

  // Limpar apenas as voltas
  const clearLaps = useCallback((): void => {
    setLaps([]);
  }, []);

  // Atualiza o tempo a cada segundo
  useEffect(() => {
    let interval: number;

    if (isRunning) {
      interval = setInterval(() => {
        setTimeInSeconds((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  return {
    // Estado atual
    time: formatTime(timeInSeconds),
    isRunning,
    laps,

    // Controles
    start,
    pause,
    reset,
    addLap,
    clearLaps,

    // Setters diretos (se precisar)
    setTime: setTimeInSeconds,
    setIsRunning,
    setLaps,
  };
};
