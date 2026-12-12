const COUNTDOWN_DURATION_MS = 220 * 24 * 60 * 60 * 1000;
const COUNTDOWN_END_AT = new Date("2027-07-21T00:53:30+06:00").getTime();
const COUNTDOWN_START_AT = COUNTDOWN_END_AT - COUNTDOWN_DURATION_MS;

export function getCountdown(now = Date.now()) {
  const remaining = Math.max(0, COUNTDOWN_END_AT - now);
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);
  const progress = Math.min(
    100,
    Math.max(0, ((now - COUNTDOWN_START_AT) / COUNTDOWN_DURATION_MS) * 100),
  );

  return { days, hours, minutes, seconds, progress };
}
