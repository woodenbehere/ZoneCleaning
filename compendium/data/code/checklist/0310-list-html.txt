/* Building one Daily or Weekly list, and finding the open zone */
function listHTML(z, freq, title, note) {
  const done = state[freq].done;
  const { done: d, total: t } = tally(z[freq], done);
  const complete = t && d === t;
  const items = z[freq]
    .map(task => {
      if (task.sub && task.sub.length) {
        const sd = task.sub.filter(s => done[s.id]).length,
          st = task.sub.length;
        const cls = sd === st ? 'checked' : sd ? 'partial' : '';
        return `<li class="task">
        <div class="row ${cls}" data-group="${task.id}" data-freq="${freq}">
          <span class="box">${CHECK}</span><span class="txt">${esc(task.t)}</span>
          <span class="count">${sd}/${st}</span>${editing ? `<button class="del" data-del="${task.id}" data-freq="${freq}">✕</button>` : ''}
        </div>
        <ul class="sub">${task.sub
          .map(
            s => `
          <li><div class="row ${done[s.id] ? 'checked' : ''}" data-leaf="${s.id}" data-freq="${freq}">
            <span class="box">${CHECK}</span><span class="txt">${esc(s.t)}</span>
            ${editing ? `<button class="del" data-del="${s.id}" data-parent="${task.id}" data-freq="${freq}">✕</button>` : ''}
          </div></li>`
          )
          .join('')}
        </ul></li>`;
      }
      return `<li class="task"><div class="row ${done[task.id] ? 'checked' : ''}" data-leaf="${task.id}" data-freq="${freq}">
      <span class="box">${CHECK}</span><span class="txt">${esc(task.t)}</span>
      ${editing ? `<button class="del" data-del="${task.id}" data-freq="${freq}">✕</button>` : ''}
    </div></li>`;
    })
    .join('');

  return `<section class="list">
    <div class="lhead"><div><h3>${title}</h3><div class="meta">${note}</div></div>
      ${complete ? '<span class="done-badge">✓ All done</span>' : `<span class="meta">${d} of ${t}</span>`}</div>
    <div class="lbar"><i style="width:${pct(d, t)}%"></i></div>
    <ul>${items || '<li class="task"><div class="row"><span class="txt" style="color:var(--muted)">No tasks</span></div></li>'}</ul>
    ${editing ? `<form class="addrow" data-add="${freq}"><input placeholder="Add a ${title.toLowerCase()} task" maxlength="80"><button>Add</button></form>` : ''}
  </section>`;
}

function activeZone() {
  return state.zones.find(z => z.id === state.active) || state.zones[0];
}
