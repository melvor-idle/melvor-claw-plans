declare var __autoFarming: number | null;

if (globalThis.__autoFarming) {
  clearInterval(globalThis.__autoFarming);
  globalThis.__autoFarming = null;
}

function startFarming() {
  const farming = game.farming;

  for (const plot of farming.plots.allObjects) {
    if (plot.state === 3) {
      farming.harvestPlot(plot);
    } else if (plot.state === 4) {
      farming.clearDeadPlot(plot);
    } else if (plot.state === 1) {
      const compost = farming.composts.getObjectByID('melvorD:Compost');
      if (compost && plot.compostLevel < 100) {
        const needed = Math.ceil((100 - plot.compostLevel) / compost.compostValue);
        const owned = game.bank.getQty(compost);
        if (owned < needed) {
          const purchase = game.shop.purchasesByItem.get(compost);
          if (purchase) {
            game.shop.buyQuantity = needed - owned;
            game.shop.buyItemOnClick(purchase, true);
          }
        }
        farming.compostPlot(plot, compost, needed);
        const recipe = plot.selectedRecipe;
        if (recipe && farming.getOwnedRecipeSeeds(recipe) >= farming.getRecipeSeedCost(recipe)) {
          farming.plantPlot(plot, recipe);
          farming.createGrowthTimer([plot], farming.getRecipeInterval(recipe));
        }
      }
    }
  }
}

startFarming();

globalThis.__autoFarming = setInterval(() => {
  startFarming();
}, 3600 * 1000);
