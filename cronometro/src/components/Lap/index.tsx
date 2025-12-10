import { useState } from 'react';
import { FaEdit } from 'react-icons/fa';

interface LapProps {
  lap: {
    id: number;
    formatted: {
      hours: string;
      minutes: string;
      seconds: string;
    };
  };
  index: number;
  totalLaps: number;
  lapNames: { [key: number]: string };
  onNameChange: (lapId: number, newName: string) => void;
}

export function Lap({ lap, index, totalLaps, lapNames, onNameChange }: LapProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(lapNames[lap.id] || `Volta ${totalLaps - index}`);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    onNameChange(lap.id, tempName);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      onNameChange(lap.id, tempName);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempName(e.target.value);
  };

  return (
    <li className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg border border-gray-700/30 hover:bg-gray-700/50 transition-colors group">
      <div className="flex items-center flex-1 gap-2">
        {isEditing ? (
          <input
            type="text"
            value={tempName}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="w-full bg-gray-700 border border-blue-500 rounded px-2 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            autoFocus
            maxLength={20}
          />
        ) : (
          <>
            <span className="text-gray-300">
              {lapNames[lap.id] || `Volta ${index + 1}`}
            </span>
            <button
              onClick={handleEdit}
              className="p-1 hover:bg-gray-600 rounded"
              title="Editar nome"
            >
              <FaEdit size={12} className="text-gray-400" />
            </button>
          </>
        )}
      </div>

      <span className="font-mono text-blue-400">
        {lap.formatted.hours}:{lap.formatted.minutes}:{lap.formatted.seconds}
      </span>
    </li>
  );
}