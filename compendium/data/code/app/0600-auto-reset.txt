/* Resetting at midnight and when the app is reopened */
// Auto-reset at midnight / when reopened
setInterval(() => {
  if (state.daily.key !== dayKey() || state.weekly.key !== weekKey()) render();
}, 60000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) render();
});
