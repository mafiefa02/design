#!/usr/bin/env node
const [command] = process.argv.splice(2, 1);

if (command === "check") await import("./check.ts");
else if (command === "fonts") await import("./fonts.ts");
else {
  console.log("Usage: design check <src> | design fonts [preset]");
  process.exit(command ? 1 : 0);
}
