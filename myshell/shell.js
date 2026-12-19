#!/usr/bin/env node

import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ "
});

rl.on("line", (line) => {
  console.log(`${line}: command not found`);
  rl.prompt();
});

rl.prompt();