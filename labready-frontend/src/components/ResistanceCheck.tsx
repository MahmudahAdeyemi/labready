import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, XAxis, YAxis } from "recharts";
import { askTutor } from "../api/labready";
import type { ReadingsData } from "../types/experiment";

type Props = { rows: { v: number; i: number }[]; settings: ReadingsData };

export function ResistanceCheck({ rows, settings }: Props) {
  const { id } = useParams<{ id: string }>();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [correct, setCorrect] = useState(false);

  const check = async () => {
    // how far off is the answer, as a percentage?
    const error = (Math.abs(Number(answer) - settings.resistance) / settings.resistance) * 100;
    const isRight = error <= settings.tolerancePercent;
    setCorrect(isRight);

    if (isRight) return setFeedback("Correct!");

    setFeedback("Checking...");
    const message = await askTutor({
      experimentId: id!,
      step: "readings",
      issue: "wrong_resistance",
      studentInput: JSON.stringify({ answer, rows }),
    });
    setFeedback(message ?? settings.hint);
  };

  return (
    <div className="flex flex-col gap-4">
      <ResponsiveContainer width="100%" height={260}>
        <ScatterChart>
          <CartesianGrid />
          <XAxis type="number" dataKey="i" name="I" unit=" A" />
          <YAxis type="number" dataKey="v" name="V" unit=" V" />
          <Scatter data={[...rows].sort((a, b) => a.i - b.i)} fill="#1d4ed8" line />
        </ScatterChart>
      </ResponsiveContainer>

      <input
        type="number"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Your value of R (Ω)"
        className="rounded-xl border border-gray-300 p-4"
      />
      <button onClick={check} disabled={!answer}
        className="rounded-xl bg-blue-700 py-4 text-white disabled:opacity-50">
        Check my answer
      </button>

      {feedback && <p className="rounded-2xl bg-amber-50 p-4">{feedback}</p>}
      {correct && <Link to={`/experiments/${id}/quiz`} className="text-center text-blue-700">Take the quiz</Link>}
    </div>
  );
}