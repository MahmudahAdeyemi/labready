import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExperiment } from "../api/labready";
import type { QuizData } from "../types/experiment";

export function Quiz() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getExperiment(id)
      .then((data) => setQuiz(data.quiz))
      .catch(() => setError("Couldn't load the quiz."));
  }, [id]);

  if (error) return <p className="p-6">{error}</p>;
  if (!quiz) return <p className="p-6">Loading...</p>;

  const q = quiz.questions[index];

  const pick = (option: number) => {
    setPicked(option);
    if (option === q.answer) setScore(score + 1);
  };

  const next = () => {
    if (index + 1 < quiz.questions.length) {
      setIndex(index + 1);
      setPicked(null);
    } else {
      navigate(`/experiments/${id}/result`, {
        state: { score, total: quiz.questions.length, passPercent: quiz.passPercent },
      });
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-3 p-6 md:max-w-2xl">
      <p className="text-sm text-gray-500">
        Step 4 of 4 · Question {index + 1} of {quiz.questions.length}
      </p>
      <h1 className="text-xl font-bold">{q.question}</h1>

      {q.options.map((option, i) => {
        let style = "border-gray-300";
        if (picked !== null && i === q.answer) style = "border-green-600 bg-green-50";
        else if (picked === i) style = "border-red-600 bg-red-50";

        return (
          <button key={option} onClick={() => pick(i)} disabled={picked !== null}
            className={`rounded-xl border p-4 text-left ${style}`}>
            {option}
          </button>
        );
      })}

      {picked !== null && (
        <>
          <p className="rounded-2xl bg-amber-50 p-4">{q.explanation}</p>
          <button onClick={next} className="rounded-xl bg-blue-700 py-4 text-white">
            {index + 1 < quiz.questions.length ? "Next" : "See result"}
          </button>
        </>
      )}
    </main>
  );
}