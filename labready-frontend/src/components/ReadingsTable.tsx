import { useState } from "react";
import type { ReadingsData } from "../types/experiment";
import { ResistanceCheck } from "./ResistanceCheck";

export function ReadingsTable({ settings }: { settings: ReadingsData }) {
  const [voltage, setVoltage] = useState(settings.minVoltage);
  const [rows, setRows] = useState<{ v: number; i: number }[]>([]);

  const record = () => {
    const noise = 1 + ((Math.random() * 2 - 1) * settings.noisePercent) / 100;
    const current = (voltage / settings.resistance) * noise;
    setRows([...rows, { v: voltage, i: Number(current.toFixed(3)) }]);
  };

   return (
    <div className="flex flex-col gap-4">
      <label className="font-semibold">
        Voltage: {voltage} V
        <input
          type="range"
          className="mt-2 w-full accent-blue-700"
          min={settings.minVoltage}
          max={settings.maxVoltage}
          step={settings.step}
          value={voltage}
          onChange={(e) => setVoltage(Number(e.target.value))}
        />
      </label>

      <button
        onClick={record}
        disabled={rows.some((r) => r.v === voltage)}
        className="rounded-xl bg-blue-700 py-4 text-white disabled:opacity-50"
      >
        Record reading
      </button>

      <div className="rounded-2xl border border-gray-300 p-4">
        <table className="w-full text-center">
          <thead>
            <tr><th className="pb-2">V (volts)</th><th className="pb-2">I (amps)</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.v} className="border-t border-gray-200">
                <td className="py-2">{r.v}</td>
                <td className="py-2">{r.i}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-gray-500">
        {rows.length} of {settings.minReadings} readings
      </p>
      {rows.length >= settings.minReadings && (
  <ResistanceCheck rows={rows} settings={settings} />
)}
    </div>
  );
}