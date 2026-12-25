import { Link, useLocation, useParams } from "react-router-dom";

export function Result() {
  const { id } = useParams<{ id: string }>();
  const { state } = useLocation();

  if (!state) return <Link to={`/experiments/${id}/quiz`} className="p-6">Take the quiz first</Link>;

  const passed = (state.score / state.total) * 100 >= state.passPercent;

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold">{passed ? "You're lab ready 🎉" : "Almost there"}</h1>
      <p>Quiz score: {state.score} of {state.total}</p>

      {!passed && (
        <Link to={`/experiments/${id}/quiz`} className="rounded-xl bg-blue-700 py-4 text-white">
          Try the quiz again
        </Link>
      )}
      <Link to="/" className="text-blue-700">Back to experiments</Link>
    </main>
  );
}