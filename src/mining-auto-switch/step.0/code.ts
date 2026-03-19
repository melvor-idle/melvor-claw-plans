declare var __miningAutoSwitch: number | null;

if (globalThis.__miningAutoSwitch) {
  clearInterval(globalThis.__miningAutoSwitch);
  globalThis.__miningAutoSwitch = null;
}

globalThis.__miningAutoSwitch = setInterval(() => {
  const mining = game.mining;
  const active = mining.selectedRock;
  if (!active) return;
  if (active.currentHP <= 0 || active.isRespawning) {
    const rocks = mining.actions.allObjects.filter(r => r !== active && !r.isRespawning && r.currentHP > 0 && mining.level >= r.level).sort((a, b) => b.level - a.level);
    if (rocks.length > 0) {
      mining.onRockClick(rocks[0]);
    }
  }
}, 1000);
