/* The settings sheet: week start, rotate, clear, restore */
// Settings sheet
const sheet = $('#sheet');
$('#setBtn').onclick = () => {
  $('#weekStart').value = state.weekStart;
  sheet.classList.add('open');
};
$('#closeSheet').onclick = () => sheet.classList.remove('open');
sheet.onclick = e => {
  if (e.target === sheet) sheet.classList.remove('open');
};
$('#weekStart').onchange = e => {
  state.weekStart = +e.target.value;
  state.weekly.key = weekKey();
  save();
  render();
};
$('#rotateBtn').onclick = () => {
  const ids = state.zones.map(z => z.id),
    old = { ...state.names },
    n = {};
  ids.forEach((id, i) => {
    n[ids[(i + 1) % ids.length]] = old[id] || '';
  });
  state.names = n;
  save();
  render();
  toast('Zones rotated');
};
$('#clearDay').onclick = () => {
  state.daily.done = {};
  save();
  render();
  toast("Today's checks cleared");
};
$('#clearWeek').onclick = () => {
  state.weekly.done = {};
  save();
  render();
  toast("This week's checks cleared");
};
$('#restore').onclick = () => {
  if (!confirm('Restore the original task lists? Your added or removed tasks will be undone.')) return;
  state.zones = buildDefaults();
  save();
  render();
  toast('Original lists restored');
};
