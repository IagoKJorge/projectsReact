import { useState } from 'react';
import { Lap } from '../Lap';

interface FormattedTime {
  hours: string;
  minutes: string;
  seconds: string;
}

interface LapType {
  id: number;
  formatted: FormattedTime;
}

interface LapsListProps {
  laps: LapType[];
}

export function LapsList({ laps }: LapsListProps) {
  const [lapNames, setLapNames] = useState<{ [key: number]: string }>({});

  const handleNameChange = (lapId: number, newName: string) => {
    setLapNames(prev => ({
      ...prev,
      [lapId]: newName
    }));
  };

  if (laps.length === 0) {
    return (
      <div className="w-full mt-4">
        <h3 className="text-lg font-semibold text-gray-300 mb-3 text-center">
          Voltas
        </h3>
        <div className="text-center text-gray-500 text-sm p-4 bg-gray-800/30 rounded-lg border border-gray-700/20">
          Nenhuma volta registrada
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-4">
      <h3 className="text-lg font-semibold text-gray-300 mb-3 text-center">
        Voltas ({laps.length})
      </h3>
      <ul className="space-y-2 max-h-60 overflow-y-auto">
        {laps.map((lap, index) => (
          <Lap
            key={lap.id}
            lap={lap}
            index={index}
            totalLaps={laps.length}
            lapNames={lapNames}
            onNameChange={handleNameChange}
          />
        ))}
      </ul>

      <div className="text-center text-gray-400 text-xs mt-3">
        Clique no ícone ✏️ para editar o nome
      </div>
    </div>
  );
}