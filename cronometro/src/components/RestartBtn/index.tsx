import { FaUndo } from "react-icons/fa";

interface RestartBtnProps {
  reset: () => void;
  isRunning?: boolean;
  hasLaps?: boolean;
  currentTime?: number;
}

export function RestartBtn({ reset, isRunning = false, hasLaps = false, currentTime = 0 }: RestartBtnProps) {
  // ✅ CORREÇÃO: Só fica desabilitado se:
  // - NÃO está rodando E
  // - NÃO tem voltas E  
  // - tempo é zero (ou muito próximo)
  const isDisabled = !isRunning && !hasLaps && currentTime === 0;

  return (
    <button
      onClick={reset}
      disabled={isDisabled}
      className={`
        flex items-center justify-center rounded-full 
        py-4 shadow-lg transition-all duration-300
        transform active:scale-95
        focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-[#1c1f2a]
        
        /* Estado normal */
        bg-red-600 hover:bg-red-500 
        hover:shadow-xl hover:scale-105
        
        /* Estado desabilitado */
        disabled:bg-gray-700 disabled:text-gray-400
        disabled:shadow-none disabled:scale-100
        disabled:cursor-not-allowed disabled:grayscale
        disabled:hover:bg-gray-700
      `}
      title={isDisabled ? "Não há nada para resetar" : "Resetar cronômetro"}
    >
      <FaUndo className={`transition-transform duration-300 ${isDisabled ? '' : 'hover:rotate-180'}`} />
    </button>
  );
}