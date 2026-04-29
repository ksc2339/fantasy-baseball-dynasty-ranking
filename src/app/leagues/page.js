"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { defaultRules } from "@/lib/scoring";

const STORAGE_KEY = "dynasty-league-rules";

export default function LeaguesPage() {
  const [leagueName, setLeagueName] = useState("My Dynasty League");
  const [rules, setRules] = useState(defaultRules);
  const [message, setMessage] = useState("");

  const enabledCount = useMemo(() => rules.filter((rule) => rule.enabled).length, [rules]);

  function updateRule(index, field, value) {
    setRules((prev) =>
      prev.map((rule, i) => (i === index ? { ...rule, [field]: value } : rule))
    );
  }

  function saveRules() {
    const payload = { leagueName, rules };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setMessage("League rules saved locally. Open Rankings to apply.");
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-10">
      <h1 className="text-2xl font-bold">League Rule Configuration</h1>
      <label className="flex max-w-md flex-col gap-2">
        <span className="text-sm text-slate-300">League Name</span>
        <input
          className="rounded border border-slate-600 bg-slate-900 px-3 py-2"
          value={leagueName}
          onChange={(event) => setLeagueName(event.target.value)}
        />
      </label>

      <p className="text-sm text-slate-300">
        Enabled categories: <strong>{enabledCount}</strong>
      </p>

      <div className="overflow-x-auto rounded border border-slate-700">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-3 py-2">Stat</th>
              <th className="px-3 py-2">Use</th>
              <th className="px-3 py-2">Weight</th>
              <th className="px-3 py-2">Direction</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule, index) => (
              <tr key={rule.statKey} className="border-t border-slate-700">
                <td className="px-3 py-2">{rule.label}</td>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={(event) => updateRule(index, "enabled", event.target.checked)}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    className="w-24 rounded border border-slate-600 bg-slate-900 px-2 py-1"
                    type="number"
                    min="0"
                    step="0.1"
                    value={rule.weight}
                    onChange={(event) => updateRule(index, "weight", Number(event.target.value))}
                  />
                </td>
                <td className="px-3 py-2">
                  <select
                    className="rounded border border-slate-600 bg-slate-900 px-2 py-1"
                    value={rule.higherIsBetter ? "high" : "low"}
                    onChange={(event) =>
                      updateRule(index, "higherIsBetter", event.target.value === "high")
                    }
                  >
                    <option value="high">Higher is better</option>
                    <option value="low">Lower is better</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3">
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-500" onClick={saveRules}>
          Save League Rules
        </button>
        <Link className="rounded border border-slate-500 px-4 py-2 font-semibold hover:bg-slate-800" href="/rankings">
          Go to Rankings
        </Link>
      </div>
      {message && <p className="text-sm text-emerald-300">{message}</p>}
    </main>
  );
}
