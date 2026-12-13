export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((n) => n.toString().padStart(2, "0"))
    .join(":");
}

export function pingTone(ping: number): "good" | "ok" | "poor" {
  if (ping < 50) return "good";
  if (ping < 120) return "ok";
  return "poor";
}

export function loadLabel(load: "low" | "medium" | "high"): string {
  if (load === "low") return "Low";
  if (load === "medium") return "Medium";
  return "High";
}
