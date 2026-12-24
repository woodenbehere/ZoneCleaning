/* Edit mode: adding tasks, the assigned name, and the pencil button */
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-add]');
  if (!f) return;
  e.preventDefault();
  const v = f.querySelector('input').value.trim();
  if (!v) return;
  activeZone()[f.dataset.add].push({ id: newId(), t: v });
  save();
  render();
  const again = document.querySelector(`[data-add="${f.dataset.add}"] input`);
  if (again) again.focus();
});

document.addEventListener('input', e => {
  if (e.target.id === 'who') {
    state.names[state.active] = e.target.value;
    save();
  }
});

$('#editBtn').onclick = () => {
  editing = !editing;
  $('#editBtn').classList.toggle('on', editing);
  toast(editing ? 'Edit mode: add or remove tasks' : 'Edits saved');
  render();
};
