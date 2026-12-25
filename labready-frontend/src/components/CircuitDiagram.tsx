import type { SetupData } from "../types/experiment";

// where each slot sits on this drawing
const positions: Record<string, { x: number; y: number }> = {
  series: { x: 40, y: 105 },
  parallel: { x: 160, y: 105 },
};

type Props = {
  setup: SetupData;
  placed: Record<string, string>;
  onPlace: (slotId: string) => void;
};

export function CircuitDiagram({ setup, placed, onPlace }: Props) {
  return (
    <svg viewBox="0 0 320 190" className="w-full">
      <path
        d="M40 50H135M185 50H280V160H184M136 160H40V50M100 50V105H135M185 105H220V50M136 145v30M148 152v16M160 145v30M172 152v16"
        fill="none" stroke="currentColor" strokeWidth="2"
      />
      <rect x="135" y="38" width="50" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="160" y="28" textAnchor="middle" fontSize="12">Resistor</text>

      {setup.slots.map((slot) => {
        const pos = positions[slot.id];
        if (!pos) return null;
        const meter = setup.meters.find((m) => m.id === placed[slot.id]);

        return (
          <g
            key={slot.id}
            role="button"
            tabIndex={0}
            aria-label={`${slot.label}: ${meter?.name ?? "empty"}`}
            onClick={() => onPlace(slot.id)}
            onKeyDown={(e) => e.key === "Enter" && onPlace(slot.id)}
            className="cursor-pointer"
          >
            <circle cx={pos.x} cy={pos.y} r="24" fill="white" stroke="#1d4ed8"
              strokeWidth="2" strokeDasharray={meter ? undefined : "5"} />
            <text x={pos.x} y={pos.y + 7} textAnchor="middle" fontSize="20">
              {meter?.symbol ?? "?"}
            </text>
          </g>
        );
      })}
    </svg>
  );
}