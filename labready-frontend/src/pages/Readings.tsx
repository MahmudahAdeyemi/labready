import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getExperiment } from "../api/labready";
import { ReadingsTable } from "../components/ReadingsTable.tsx";
import type { ReadingsData } from "../types/experiment";


export function Readings() {
  const { id } = useParams<{ id: string }>();
  const [readings, setReadings] = useState<ReadingsData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getExperiment(id)
      .then((data) => setReadings(data.readings))
      .catch(() => setError("Couldn't load the circuit."));
  }, [id]);

  if (error) return <p className="p-6">{error}</p>;
  if (!readings) return <p className="p-6">Loading...</p>;

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-6 md:max-w-3xl">
      <p className="text-sm text-gray-500">Step 3 of 4</p>
      <h1 className="text-2xl font-bold">Take readings</h1>
      <ReadingsTable settings={readings} />
    </main>
  );
}