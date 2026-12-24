/* Tapping: switch zone, check a chore, check a group, delete in edit mode */
// Events
document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]');
  if (tab) {
    state.active = tab.dataset.tab;
    save();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const del = e.target.closest('[data-del]');
  if (del) {
    e.stopPropagation();
    const z = activeZone(),
      list = z[del.dataset.freq];
    if (del.dataset.parent) {
      const p = list.find(t => t.id === del.dataset.parent);
      p.sub = p.sub.filter(s => s.id !== del.dataset.del);
      if (!p.sub.length) delete p.sub;
    } else {
      z[del.dataset.freq] = list.filter(t => t.id !== del.dataset.del);
    }
    save();
    render();
    return;
  }

  const leaf = e.target.closest('[data-leaf]');
  if (leaf && !editing) {
    const done = state[leaf.dataset.freq].done,
      id = leaf.dataset.leaf;
    if (done[id]) delete done[id];
    else done[id] = true;
    save();
    celebrate(leaf.dataset.freq);
    render();
    return;
  }

  const grp = e.target.closest('[data-group]');
  if (grp && !editing) {
    const freq = grp.dataset.freq,
      done = state[freq].done;
    const task = activeZone()[freq].find(t => t.id === grp.dataset.group);
    const all = task.sub.every(s => done[s.id]);
    task.sub.forEach(s => {
      if (all) delete done[s.id];
      else done[s.id] = true;
    });
    save();
    celebrate(freq);
    render();
    return;
  }
});
