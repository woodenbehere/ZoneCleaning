/* Day and week keys, and the daily/weekly reset */
function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function weekKey(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() - state.weekStart + 7) % 7));
  return dayKey(x);
}
function rollover() {
  const dk = dayKey(),
    wk = weekKey();
  let changed = false;
  if (state.daily.key !== dk) {
    state.daily = { key: dk, done: {} };
    changed = true;
  }
  if (state.weekly.key !== wk) {
    state.weekly = { key: wk, done: {} };
    changed = true;
  }
  if (changed) save();
}
