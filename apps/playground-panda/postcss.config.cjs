const path = require("node:path");

const pandaRoot = path.join(__dirname, "../../packages/ui/panda");

module.exports = {
  plugins: {
    "@pandacss/dev/postcss": {
      // include paths in packages/ui/panda/panda.config.ts are relative to this cwd
      cwd: pandaRoot,
      configPath: path.join(pandaRoot, "panda.config.ts"),
    },
  },
};
