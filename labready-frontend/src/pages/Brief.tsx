import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getExperiment } from "../api/labready";
import type { Experiment } from "../types/experiment";

export function Brief() {
  const { id } = useParams<{ id: string }>();
  const [experiment, setExperiment] = useState<Experiment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    const fetchExperiment = async () => {
      try {
        setError("");

        const data = await getExperiment(id);

        if (!cancelled) {
          setExperiment(data);
        }
      } catch {
        if (!cancelled) {
          setError("Couldn't load this experiment.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchExperiment();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error || !experiment) return <p>{error || "Experiment not found."}</p>;

   return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-4 p-6 md:max-w-3xl">
      <header className="space-y-1">
        <p className="text-sm text-gray-500">Step 1 of 4</p>
        <h1 className="text-2xl font-bold">{experiment.title}</h1>
        <p>Aim: {experiment.aim}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-gray-300 p-4">
          <h2 className="mb-2 font-bold">Equipment</h2>
          <ul className="space-y-1">
            {experiment.equipment.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <h2 className="mb-2 font-bold">Safety</h2>
          <ul className="space-y-1">
            {experiment.safety.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>

      <Link
        to={`/experiments/${id}/setup`}
        className="mt-auto rounded-xl bg-blue-700 py-4 text-center font-semibold text-white hover:bg-blue-800 md:self-end md:px-10"
      >
        Set up the circuit
      </Link>
    </main>
  );
}
