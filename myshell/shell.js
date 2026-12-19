input: process.stdin //it listen the keyboard input
output: process.stdout //it print the output to the screen

rl.on("line", (line) => {
  console.log(line);
  rl.prompt();
});

rl.prompt(); // show "$" the first time
for await (const line of rl) {
  console.log(line);
}