import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-bold">Dynasty Baseball Ranker</h1>
      <p className="max-w-2xl text-sm text-slate-300">
        Build rankings with league-specific categories, weights, and scoring direction.
        Configure your own rules, then see rankings update instantly.
      </p>
      <div className="flex gap-3">
        <Link className="rounded bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-500" href="/leagues">
          Configure League Rules
        </Link>
        <Link className="rounded border border-slate-500 px-4 py-2 font-semibold hover:bg-slate-800" href="/rankings">
          View Rankings
        </Link>
      </div>
    </main>
  );
}
