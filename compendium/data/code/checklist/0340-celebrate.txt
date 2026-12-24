/* The 'list done' message and buzz */
function celebrate(freq) {
  const z = activeZone(),
    { done, total } = tally(z[freq], state[freq].done);
  if (total && done === total) {
    toast(`${z.icon} ${z.short} ${freq} list done!`);
    if (navigator.vibrate) navigator.vibrate(40);
  }
}
