import { FaStopwatch } from "react-icons/fa";

interface LapBtnProps {
  addLap: () => void;
  isRunning: boolean;
}

export function LapBtn({ addLap, isRunning }: LapBtnProps) {
  return (
    <button
      onClick={addLap}
      disabled={!isRunning}
      aria-label={isRunning ? "Marcar volta" : "Cronômetro parado"}
      title={isRunning ? "Marcar Volta (Lap)" : "Inicie o cronômetro para marcar voltas"}
      className={`
        flex items-center justify-center rounded-full 
        py-4 shadow-lg transition-all duration-300
        transform active:scale-95
        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[#1c1f2a]
        
        /* Estado normal (habilitado) */
        bg-blue-600 hover:bg-blue-500 
        hover:shadow-xl hover:scale-105
        ${isRunning ? 'animate-pulse-slow' : ''}
        
        /* Estado desabilitado */
        disabled:bg-gray-700 disabled:text-gray-400
        disabled:shadow-none disabled:scale-100
        disabled:cursor-not-allowed disabled:grayscale
        disabled:hover:bg-gray-700 disabled:animate-none
      `}
    >
      <FaStopwatch 
        className={`
          transition-all duration-300
          ${isRunning ? 'hover:scale-110 hover:rotate-12' : ''}
        `} 
      />
    </button>
  );
}