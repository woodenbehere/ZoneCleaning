/* Drawing the whole screen: header, totals, tabs and the zone */
function render() {
  rollover();
  const now = new Date();
  $('#date').textContent = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  // Summary
  let dD = 0,
    dT = 0,
    wD = 0,
    wT = 0;
  state.zones.forEach(z => {
    const a = tally(z.daily, state.daily.done),
      b = tally(z.weekly, state.weekly.done);
    dD += a.done;
    dT += a.total;
    wD += b.done;
    wT += b.total;
  });
  $('#dayNum').textContent = `${dD}/${dT}`;
  $('#dayBar').style.width = pct(dD, dT) + '%';
  $('#wkNum').textContent = `${wD}/${wT}`;
  $('#wkBar').style.width = pct(wD, wT) + '%';

  // Tabs
  $('#tabs').innerHTML = state.zones
    .map((z, i) => {
      const a = tally(z.daily, state.daily.done);
      const cls = a.total && a.done === a.total ? 'full' : a.done ? 'some' : '';
      return `<button data-tab="${z.id}" class="${z.id === state.active ? 'active' : ''}">
      <span class="ring ${cls}"></span><span class="e">${z.icon}</span>Zone ${i + 1}<br>${esc(z.short)}</button>`;
    })
    .join('');

  // Zone view
  const zi = Math.max(
    0,
    state.zones.findIndex(z => z.id === state.active)
  );
  const z = state.zones[zi];
  document.documentElement.style.setProperty('--zc', z.color);
  const resetDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][state.weekStart];

  $('#main').innerHTML = `
    <div class="zonehead">
      <div class="top"><span class="emoji">${z.icon}</span>
        <div><div class="zn">Zone ${zi + 1}</div><h2>${esc(z.name)}</h2></div></div>
      <div class="assign"><label for="who">Assigned to</label>
        <input id="who" placeholder="Tap to add a name" value="${esc(state.names[z.id] || '')}" maxlength="30"></div>
    </div>
    ${listHTML(z, 'daily', 'Daily', 'Resets each morning')}
    ${listHTML(z, 'weekly', 'Weekly', 'Resets ' + resetDay)}`;
}
