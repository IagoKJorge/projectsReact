import { FaPause } from "react-icons/fa";

interface PausaBtnProps {
  pause: () => void;
  isRunning: boolean;
}

export function PausaBtn({ pause, isRunning }: PausaBtnProps) {
  return (
    <button
      onClick={pause}
      disabled={!isRunning}
      aria-label={isRunning ? "Pausar cronômetro" : "Cronômetro parado"}
      title={isRunning ? "Pausar" : "Cronômetro já está pausado"}
      className={`
        flex items-center justify-center rounded-full 
        py-4 shadow-lg transition-all duration-300
        transform active:scale-95
        focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-[#1c1f2a]
        
        /* Estado normal (habilitado) */
        bg-yellow-500 hover:bg-yellow-400 
        hover:shadow-xl hover:scale-105
        ${isRunning ? 'animate-pulse-slow' : ''}
        
        /* Estado desabilitado */
        disabled:bg-gray-700 disabled:text-gray-400
        disabled:shadow-none disabled:scale-100
        disabled:cursor-not-allowed disabled:grayscale
        disabled:hover:bg-gray-700 disabled:animate-none
      `}
    >
      <FaPause className={`transition-transform duration-300 ${isRunning ? 'hover:scale-110' : ''}`} />
    </button>
  );
}