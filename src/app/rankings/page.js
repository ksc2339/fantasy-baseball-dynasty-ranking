"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { defaultRules } from "@/lib/scoring";

const STORAGE_KEY = "dynasty-league-rules";

export default function RankingsPage() {
  const [rankings, setRankings] = useState([]);
  const [source, setSource] = useState("demo");
  const [leagueName, setLeagueName] = useState("Default League");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRankings() {
      setLoading(true);
      setError("");

      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : { leagueName: "Default League", rules: defaultRules };

        setLeagueName(parsed.leagueName || "Default League");

        const response = await fetch("/api/rankings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rules: parsed.rules || defaultRules }),
        });

        if (!response.ok) {
          throw new Error("Failed to fetch rankings");
        }

        const data = await response.json();
        setSource(data.source);
        setRankings(data.rankings || []);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    }

    loadRankings();
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-10">
      <h1 className="text-2xl font-bold">Rankings - {leagueName}</h1>
      <p className="text-sm text-slate-300">
        Data source: <strong>{source}</strong>
      </p>

      {loading && <p>Loading rankings...</p>}
      {error && <p className="text-red-300">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto rounded border border-slate-700">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-3 py-2">Rank</th>
                <th className="px-3 py-2">Player</th>
                <th className="px-3 py-2">Team</th>
                <th className="px-3 py-2">Pos</th>
                <th className="px-3 py-2">Score</th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((player, index) => (
                <tr key={player.id} className="border-t border-slate-700">
                  <td className="px-3 py-2">{index + 1}</td>
                  <td className="px-3 py-2">{player.name}</td>
                  <td className="px-3 py-2">{player.team}</td>
                  <td className="px-3 py-2">{player.position}</td>
                  <td className="px-3 py-2">{player.totalScore.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex gap-3">
        <Link className="rounded border border-slate-500 px-4 py-2 font-semibold hover:bg-slate-800" href="/leagues">
          Edit Rules
        </Link>
        <Link className="rounded border border-slate-500 px-4 py-2 font-semibold hover:bg-slate-800" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}
