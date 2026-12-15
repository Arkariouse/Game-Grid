// Team colors, in the order teams are added. An event has 2 to 4 teams.
export const TEAM_COLORS = [
  { id: "red", label: "Red", hex: "#e0312b", ink: "#ffffff" },
  { id: "blue", label: "Blue", hex: "#1f63e0", ink: "#ffffff" },
  { id: "green", label: "Green", hex: "#1f9d55", ink: "#ffffff" },
  { id: "yellow", label: "Yellow", hex: "#f5c518", ink: "#141a33" },
];

export const MIN_TEAMS = 2;
export const MAX_TEAMS = 4;

export function defaultTeams(count) {
  return TEAM_COLORS.slice(0, count).map((c) => ({ color: c.id, name: `${c.label} Team` }));
}

export function colorOf(team) {
  return TEAM_COLORS.find((c) => c.id === team.color) || TEAM_COLORS[0];
}
