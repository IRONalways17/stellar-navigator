export function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDateToMission(time: string | Date) {
  const date = typeof time === "string" ? new Date(time) : time;
  return date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  });
}

export function getOrbitRadius(index: number, base = 110) {
  return base + (index % 4) * 24;
}
