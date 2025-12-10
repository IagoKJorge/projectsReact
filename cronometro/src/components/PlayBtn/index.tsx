import { FaPlay } from "react-icons/fa";

interface PlayBtnProps {
  start: () => void;
  isRunning: boolean;
}

export function PlayBtn({ start, isRunning }: PlayBtnProps) {
  return (
    <button
      onClick={start}
      disabled={isRunning}
      aria-label={isRunning ? "Cronômetro em execução" : "Iniciar cronômetro"}
      title={isRunning ? "Cronômetro já está rodando" : "Iniciar"}
      className={`
        flex items-center justify-center rounded-full 
        py-4 shadow-lg transition-all duration-300
        transform active:scale-95
        focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-[#1c1f2a]
        
        /* Estado normal (habilitado) */
        bg-green-600 hover:bg-green-500 
        hover:shadow-xl hover:scale-105
        ${!isRunning ? 'hover:shadow-green-500/25' : ''}
        
        /* Estado desabilitado */
        disabled:bg-gray-700 disabled:text-gray-400
        disabled:shadow-none disabled:scale-100
        disabled:cursor-not-allowed disabled:grayscale
        disabled:hover:bg-gray-700
      `}
    >
      <FaPlay 
        className={`
          transition-transform duration-300 
          ${!isRunning ? 'hover:scale-110' : ''}
          ${isRunning ? 'translate-x-0.5' : ''}
        `} 
      />
    </button>
  );
}