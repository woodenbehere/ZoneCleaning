/* Counting checked chores: leaves, tally, percent */
const leaves = list => list.flatMap(t => (t.sub && t.sub.length ? t.sub : [t]));
function tally(list, done) {
  const L = leaves(list);
  return { done: L.filter(x => done[x.id]).length, total: L.length };
}
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
