declare var __autoFarming: number | null;

if (globalThis.__autoFarming) {
  clearInterval(globalThis.__autoFarming);
  globalThis.__autoFarming = null;
}

globalThis.__autoFarming = setInterval(() => {
  const farming = game.farming;
  const composts = [...farming.composts.allObjects].sort((a, b) => b.compostValue - a.compostValue);

  for (const plot of farming.plots.allObjects) {
    if (plot.state === 3) {
      farming.harvestPlot(plot);
    }
    if (plot.state === 4) {
      farming.clearDeadPlot(plot);
    }
    if (plot.state === 1) {
      const compost = composts.find(c => game.bank.getQty(c) > 0);
      if (compost) farming.compostPlot(plot, compost, 1);

      const recipe = plot.selectedRecipe;
      if (recipe && farming.getOwnedRecipeSeeds(recipe) >= farming.getRecipeSeedCost(recipe)) {
        farming.plantPlot(plot, recipe);
      }
    }
  }
}, 1000);
