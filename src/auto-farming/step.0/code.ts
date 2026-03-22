declare var __autoFarming: number | null;

function cleanup() {
  if (globalThis.__autoFarming) {
    clearInterval(globalThis.__autoFarming);
    globalThis.__autoFarming = null;
  }
}

function startAutoFarming() {
  cleanup();

  const farming = game.farming;
  const minHarvestTime = Math.min(
    ...farming.plots.allObjects.map(plot => {
      if (plot.state === 4 || plot.state === 1) return 0;

      if ((plot.state === 2 || plot.state === 3) && plot.plantedRecipe) {
        return plot.plantedRecipe.baseInterval - plot.growthTime * 1000;
      }

      return Infinity;
    })
  );

  globalThis.__autoFarming = setTimeout(() => {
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

    startAutoFarming();
  }, minHarvestTime + 1000);
}

startAutoFarming();
