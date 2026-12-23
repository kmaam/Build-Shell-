#!/usr/bin/env node

// myshell/shell.js
import { spawn } from "node:child_process";
// myshell/src/REPL.js
import readline from "node:readline";
// Import the handleBuiltin function from Builtin.js
import { handleBuiltin } from "./Builtin.js";

// Start the REPL (Read-Eval-Print Loop)
export function startRepl() {

    // Create terminal interface
    const rl = readline.createInterface({
        // Set the input and output streams for the readline interface
        input: process.stdin,
        // Set the output stream for the readline interface
        output: process.stdout,
        // Set the prompt string for the readline interface
        prompt: "$ "
    });

    // Listen for user input
    rl.on("line", (line) => {
        // Trim whitespace from the input line
        const commandLine = line.trim();

        // Handle empty input
        if (commandLine === "") {
            // If the input line is empty, display the prompt again
            rl.prompt();
            // Return early to avoid further processing
            return;
        }

        // Split command and arguments
        const [command, ...args] = commandLine.split(/\s+/);

        // Handle builtin commands
        const handled = handleBuiltin(command, args, rl);

        // If the command is not a builtin, execute it as an external command
        if (!handled) {
            // Spawn a child process to execute the command
            const child = spawn("node", ["--version"], {
                // Set the stdio option to "inherit" to use the parent process's stdio streams
                stdio: "inherit"
            });
            // Display the prompt again after the child process has finished executing
            child.on("close", () => {
                // Display the prompt again after the child process has finished executing
                rl.prompt();
            });
        }
    });

    // Handle Ctrl+D
    rl.on("close", () => {
        // Print exit message
        console.log("Shell terminated");
    });

    // Display the initial prompt
    rl.prompt();
}
