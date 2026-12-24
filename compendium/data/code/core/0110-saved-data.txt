/* Building the default lists, loading and saving the app's state */
function buildDefaults() {
  return DEFAULT_ZONES.map(z => {
    const mk = (arr, f) =>
      arr.map((x, i) =>
        typeof x === 'string'
          ? { id: `${z.id}${f}${i}`, t: x }
          : { id: `${z.id}${f}${i}`, t: x.t, sub: x.sub.map((s, j) => ({ id: `${z.id}${f}${i}_${j}`, t: s })) }
      );
    return {
      id: z.id,
      name: z.name,
      short: z.short || z.name,
      icon: z.icon,
      color: z.color,
      daily: mk(z.daily, 'd'),
      weekly: mk(z.weekly, 'w'),
    };
  });
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(LS));
    if (s && s.zones) return s;
  } catch (e) {}
  return {
    zones: buildDefaults(),
    names: {},
    weekStart: 0,
    daily: { key: '', done: {} },
    weekly: { key: '', done: {} },
    active: 'z1',
  };
}
/** @type {AppState} */
let state = load();
let editing = false;
function save() {
  try {
    localStorage.setItem(LS, JSON.stringify(state));
  } catch (e) {}
}
