import { calculateRankings, defaultRules } from "@/lib/scoring";
import { getSupabaseClient } from "@/lib/supabase";

const demoPlayers = [
  { id: 1, name: "Ronald Acuna Jr.", team: "ATL", position: "OF", stats: { hr: 36, sb: 62, rbi: 97, avg: 0.337, era: 0 } },
  { id: 2, name: "Bobby Witt Jr.", team: "KC", position: "SS", stats: { hr: 32, sb: 49, rbi: 109, avg: 0.304, era: 0 } },
  { id: 3, name: "Corbin Carroll", team: "ARI", position: "OF", stats: { hr: 25, sb: 54, rbi: 76, avg: 0.285, era: 0 } },
  { id: 4, name: "Spencer Strider", team: "ATL", position: "SP", stats: { hr: 0, sb: 0, rbi: 0, avg: 0, era: 3.86 } },
  { id: 5, name: "Tarik Skubal", team: "DET", position: "SP", stats: { hr: 0, sb: 0, rbi: 0, avg: 0, era: 2.39 } },
];

async function loadSupabaseData() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  const { data: players, error } = await supabase.from("players").select("*");
  if (error || !players || players.length === 0) {
    return null;
  }

  return players.map((player) => ({
    id: player.id,
    name: player.name,
    team: player.team,
    position: player.position,
    stats: player.stats_json || {},
  }));
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const rules = Array.isArray(body.rules) && body.rules.length > 0 ? body.rules : defaultRules;

  const players = (await loadSupabaseData()) || demoPlayers;
  const rankings = calculateRankings(players, rules);

  return Response.json({
    source: players === demoPlayers ? "demo" : "supabase",
    totalPlayers: rankings.length,
    rankings,
  });
}
