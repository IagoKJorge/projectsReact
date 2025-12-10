import { Cronometro } from "./components/Cronometro";
import { LapBtn } from "./components/LapBtn";
import { PausaBtn } from "./components/PausaBtn";
import { PlayBtn } from "./components/PlayBtn";
import { RestartBtn } from "./components/RestartBtn";
import { LapsList } from "./components/LapList";
import { useTimer } from "./hook";

function App() {
  const timer = useTimer();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1c1f2a] text-white">
      <div className="flex flex-col items-center gap-8 p-6 w-full max-w-sm">
        {/* Círculo do Cronômetro */}
        <div className="relative w-72 h-72 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-gray-600/40" />

          <span className="text-5xl font-medium tracking-wide">
            <Cronometro time={timer.time} />
          </span>
        </div>

        {/* Botões principais */}
        <div className="grid grid-cols-2 gap-4 w-full">
          <PlayBtn start={timer.start} isRunning={timer.isRunning} />
          <PausaBtn pause={timer.pause} isRunning={timer.isRunning} />
        </div>

        {/* Botões secundários */}
        <div className="grid grid-cols-2 gap-4 w-full">
          <LapBtn addLap={timer.addLap} isRunning={timer.isRunning} />
          <RestartBtn
            reset={timer.reset}
            isRunning={timer.isRunning}
            hasLaps={timer.laps.length > 0}
            currentTime={timer.time.total}
          />
        </div>

        {/* Lista de Voltas */}
        <LapsList laps={timer.laps} />
      </div>
    </div>
  );
}

export default App;
