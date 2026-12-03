import * as fs from "node:fs";
import * as path from "node:path";

const recipe = `The 10-Minute Fridge-Raid Scramble

Serves 1 · ~10 min · ~29 g protein

Ingredients
- 2 eggs
- 100 g Greek yogurt
- 1 slice bread
- 40 g oats
- 1 handful frozen spinach
- 1 tsp oil
- Salt, pepper, chilli flakes and a pinch of smoked paprika

Steps
1. Heat the oil in a pan over medium heat.
2. Add the frozen spinach and cook 2 minutes until soft and the water has gone.
3. Crack in the eggs and scramble gently for 2 minutes until just set.
4. Season with salt, pepper, chilli flakes and paprika.
5. Stir the oats into the yogurt while the bread toasts.
6. Spoon the eggs over the toast and eat with the yogurt and oats on the side.

Protein: ~29 g per serving — 12 g eggs, 10 g yogurt, 5 g oats, 2 g bread.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
