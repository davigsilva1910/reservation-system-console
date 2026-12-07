export function formatHour(startHour, startMinute, startSecond) {
  return `${String(startHour).padStart(2, "0")}:` +
    `${String(startMinute).padStart(2, "0")}:` +
    `${String(startSecond).padStart(2, "0")}`;
}