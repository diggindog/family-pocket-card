const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "family-pocket-card.js"), "utf8");
const output = path.join(root, ".dev", "family-pocket-card-dev.js");
const developmentCard = source
  .replaceAll("family-pocket-card", "family-pocket-card-dev")
  .replace('name:"Family Pocket"', 'name:"Family Pocket (Dev)"')
  .replace(/const CARD_VERSION = "([^"]+)";/, 'const CARD_VERSION = "$1-dev";');

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, developmentCard);
console.log(output);
