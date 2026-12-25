import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { askTutor, getExperiment } from "../api/labready";
import { CircuitDiagram } from "../components/CircuitDiagram";
import type { SetupData } from "../types/experiment";

export function Setup() {
  const { id } = useParams<{ id: string }>();
  const [setup, setSetup] = useState<SetupData | null>(null);
  const [selected, setSelected] = useState("");
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string[]>([]);
  const [correct, setCorrect] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getExperiment(id)
      .then((data) => setSetup(data.setup))
      .catch(() => setError("Couldn't load the circuit."));
  }, [id]);

  if (error) return <p className="p-6">{error}</p>;
  if (!setup) return <p className="p-6">Loading...</p>;

  const place = (slotId: string) => {
    if (!selected || checking) return;
    const rest = Object.fromEntries(
      Object.entries(placed).filter(([, meter]) => meter !== selected)
    );
    setPlaced({ ...rest, [slotId]: selected });
    setSelected("");
    setFeedback([]);
    setCorrect(false);
  };

  const check = async () => {
    if (setup.slots.some((s) => !placed[s.id])) {
      setFeedback([setup.mistakes.incomplete]);
      return;
    }

    const wrong = setup.slots.filter((s) => placed[s.id] !== setup.correct[s.id]);
    if (wrong.length === 0) {
      setCorrect(true);
      setFeedback(["Correct! Your circuit is ready."]);
      return;
    }

    setChecking(true);
    const messages = await Promise.all(
      wrong.map(async (slot) => {
        const issue = `${placed[slot.id]}@${slot.id}`;
        const message = await askTutor({
          experimentId: id!,
          step: "setup",
          issue,
          studentInput: JSON.stringify(placed),
        });
        return message ?? setup.mistakes[issue];
      })
    );
    setFeedback(messages);
    setChecking(false);
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-6 md:max-w-3xl">
      <p className="text-sm text-gray-500">Step 2 of 4</p>
      <h1 className="text-2xl font-bold">Set up the circuit</h1>
      <p className="text-gray-500">{setup.instructions}</p>

      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="rounded-2xl border border-gray-300 p-4">
          <CircuitDiagram setup={setup} placed={placed} onPlace={place} />
        </div>

        <div className="flex flex-col gap-3">
          {setup.meters.map((meter) => (
            <button
              key={meter.id}
              onClick={() => setSelected(meter.id)}
              className={`rounded-xl border p-4 ${
                selected === meter.id ? "border-blue-700 bg-blue-50" : "border-gray-300"
              }`}
            >
              {meter.name}
            </button>
          ))}

          {feedback.map((text) => (
            <p key={text} className="rounded-2xl bg-amber-50 p-4">{text}</p>
          ))}

          {correct ? (
            <Link to={`/experiments/${id}/readings`} className="rounded-xl bg-blue-700 py-4 text-center text-white">
              Take readings
            </Link>
          ) : (
            <button onClick={check} disabled={checking}
              className="rounded-xl bg-blue-700 py-4 text-white disabled:opacity-50">
              {checking ? "Checking..." : "Check circuit"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}