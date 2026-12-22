// Builtin.js
import fs from "node:fs";
// Import path and os modules for handling file paths and OS-specific operations
import path from "node:path";
// Import the os module for accessing operating system-related utility methods
import os from "node:os";

// List of shell builtins
const builtins = ["echo", "pwd", "cd", "type", "exit"];

// Check whether a command is a builtin
export function isBuiltin(command) {
    // Check if the command is in the list of builtins
    return builtins.includes(command);
}

// Find external commands in PATH
function findExternalCommand(command) {
    // Get the PATH environment variable and split it into directories
    const paths = (process.env.PATH || "").split(path.delimiter);

    // Determine the executable file extensions based on the operating system
    const extensions = process.platform === "win32"
        // For Windows, use the PATHEXT environment variable or default extensions
        ? (process.env.PATHEXT || ".EXE;.CMD;.BAT").split(";")
        : [""];
    // For Unix-like systems, use an empty string as the extension
    for (const directory of paths) {
        // Check each directory in the PATH for the command with the appropriate extensions
        for (const extension of extensions) {
            // Construct the full path to the command with the current extension
            const fullPath = path.join(directory, command + extension);

            // Check if the file exists and is executable
            try {
                // Use fs.accessSync to check if the file is accessible and executable
                fs.accessSync(fullPath, fs.constants.X_OK);
                // If the file is accessible and executable, return the full path
                return fullPath;
                // If the file is not accessible or executable, catch the error and continue searching
            } catch {
                // Continue searching
            }
        }
    }
// If the command is not found in any of the directories, return null
    return null;
}

// Handle builtin commands
export function handleBuiltin(command, args, rl) {
// Use a switch statement to handle different builtin commands
    switch (command) {

        // 1. echo
        case "echo":
            // Join the arguments with spaces and print them to the console
            console.log(args.join(" "));
            // Return true to indicate that the command was handled successfully
            return true;

        // 2. pwd
        case "pwd":
            // Print the current working directory to the console
            console.log(process.cwd());
            // Return true to indicate that the command was handled successfully
            return true;

        // 3. cd
        case "cd": {
            // Get the target directory from the arguments or default to the user's home directory
            const target = args[0] || os.homedir();
// Determine the directory to change to, handling the special case for "~"
            const directory = target === "~"
            // Use os.homedir() to get the user's home directory if the target is "~"
                ? os.homedir()
                // Otherwise, use the target directory as is
                : target;
// Attempt to change the current working directory to the specified directory
            try {
                // Use process.chdir to change the current working directory
                process.chdir(directory);
                // If successful, return true to indicate that the command was handled successfully
            } catch {
                // If an error occurs (e.g., directory does not exist), print an error message to the console
                console.log(`cd: ${target}: No such file or directory`);
            }
        // Return true to indicate that the command was handled successfully
            return true;
        }

        // 4. type
        case "type": {
            // Get the command name from the arguments
            const name = args[0];
            // If no command name is provided, print an error message and return true
            if (!name) {
                // Print an error message indicating that the operand is missing
                console.log("type: missing operand");
                // Return true to indicate that the command was handled successfully
                return true;
            }
            // Check if the command is a builtin or an external command and print the appropriate message
            if (isBuiltin(name)) {
                // If the command is a builtin, print a message indicating that it is a shell builtin
                console.log(`${name} is a shell builtin`);
                // Return true to indicate that the command was handled successfully
            } else {
                // If the command is not a builtin, attempt to find its location in the PATH
                const location = findExternalCommand(name);
               // If the command is found, print its location; otherwise, print a "not found" message
                if (location) {
                    // If the command is found, print its location to the console
                    console.log(`${name} is ${location}`);
                    // Return true to indicate that the command was handled successfully
                } else {
                    // If the command is not found, print a "not found" message to the console
                    console.log(`${name}: not found`);
                }
            }
// Return true to indicate that the command was handled successfully
            return true;
        }

        // 5. exit
        case "exit":
            // Close the readline interface and exit the shell
            rl.close();
            // Return true to indicate that the command was handled successfully
            return true;
// If the command is not recognized as a builtin, return false to indicate that it was not handled
        default:
            // Return false to indicate that the command was not handled
            return false;
    }
}
