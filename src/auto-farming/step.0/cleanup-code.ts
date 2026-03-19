if (globalThis.__autoFarming) {
  clearInterval(globalThis.__autoFarming);
  globalThis.__autoFarming = null;
}
