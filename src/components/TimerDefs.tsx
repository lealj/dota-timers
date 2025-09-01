import React from "react";
import { alarmDefinitions } from "../constants/Alarms";

interface TimerDefsProps {
  activeAlarms: Record<string, boolean>;
  setActiveAlarms: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

const TimerDefs: React.FC<TimerDefsProps> = ({ activeAlarms, setActiveAlarms }) => {
  return (
    <div>
      <h3>Select the events you would like an alarm for:</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
        }}
      >
        {alarmDefinitions.map(alarm => (
          <div key={alarm.id}>
            <input
              type="checkbox"
              id={alarm.id}
              checked={!!activeAlarms[alarm.id]}
              onChange={(e) =>
                setActiveAlarms(prev => ({ ...prev, [alarm.id]: e.target.checked }))
              }
            />
            <label htmlFor={alarm.id}>{alarm.label}</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimerDefs;