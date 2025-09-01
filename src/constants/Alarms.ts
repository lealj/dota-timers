export interface AlarmDef {
  id: string;
  label: string;
  intervalSeconds: number; // how often it occurs
  offsetSeconds: number;   // when during the interval to play
}

export const alarmDefinitions: AlarmDef[] = [
  { id: "stackCamps", label: "Stack Camps", intervalSeconds: 60, offsetSeconds: 40 },
  { id: "powerRunes", label: "Power Runes", intervalSeconds: 120, offsetSeconds: 50 },
  { id: "expTotem", label: "Exp Totem", intervalSeconds: 90, offsetSeconds: 30 },
];