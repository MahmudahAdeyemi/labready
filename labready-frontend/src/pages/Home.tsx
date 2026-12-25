import { useEffect, useState } from "react";
import { getExperiments } from "../api/labready"
import { Link } from "react-router-dom";
import type { ExperimentSummary } from "../types/experiment";

export function Home(){
    const [experiments, setExperiments] = useState<ExperimentSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getExperiments().then(setExperiments).catch(() => setError("Couldn't load experiments. Refresh to try again.")).finally(() => setLoading(false))
    }, [])

    if (loading) return <p>Loading experiments...</p>
    if (error) return <p>{error}</p>
     return (
    <main className="mx-auto w-full max-w-md p-6 md:max-w-3xl">
      <header className="space-y-1">
        <p className="text-sm text-gray-500">LabReady</p>
        <h1 className="text-3xl font-bold">Practise before the lab</h1>
        <p className="text-gray-500">Pick an experiment to rehearse.</p>
      </header>

      {experiments.length === 0 ? (
        <p className="mt-6">No experiments yet.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {experiments.map((exp) => (
            <Link
              key={exp.id}
              to={`/experiments/${exp.id}`}
              className="rounded-2xl border border-gray-300 p-5 transition hover:border-blue-700 hover:shadow-md"
            >
              <h2 className="text-xl font-bold">{exp.title}</h2>
              <p className="text-sm text-gray-500">{exp.course}</p>
              <p className="mt-3 text-sm font-semibold text-blue-700">Start</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}