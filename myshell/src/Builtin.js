
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// List of shell builtins
const builtins = ["echo", "pwd", "cd", "type", "exit"];

// Check whether a command is a builtin
export function isBuiltin(command) {
    return builtins.includes(command);
}

// Find external commands in PATH
function findExternalCommand(command) {
    const paths = (process.env.PATH || "").split(path.delimiter);

    const extensions = process.platform === "win32"
        ? (process.env.PATHEXT || ".EXE;.CMD;.BAT").split(";")
        : [""];

    for (const directory of paths) {
        for (const extension of extensions) {
            const fullPath = path.join(directory, command + extension);

            try {
                fs.accessSync(fullPath, fs.constants.X_OK);
                return fullPath;
            } catch {
                // Continue searching
            }
        }
    }

    return null;
}

// Handle builtin commands
export function handleBuiltin(command, args, rl) {

    switch (command) {

        // 1. echo
        case "echo":
            console.log(args.join(" "));
            return true;

        // 2. pwd
        case "pwd":
            console.log(process.cwd());
            return true;

        // 3. cd
        case "cd": {
            const target = args[0] || os.homedir();

            const directory = target === "~"
                ? os.homedir()
                : target;

            try {
                process.chdir(directory);
            } catch {
                console.log(`cd: ${target}: No such file or directory`);
            }

            return true;
        }

        // 4. type
        case "type": {
            const name = args[0];

            if (!name) {
                console.log("type: missing operand");
                return true;
            }

            if (isBuiltin(name)) {
                console.log(`${name} is a shell builtin`);
            } else {
                const location = findExternalCommand(name);

                if (location) {
                    console.log(`${name} is ${location}`);
                } else {
                    console.log(`${name}: not found`);
                }
            }

            return true;
        }

        // 5. exit
        case "exit":
            rl.close();
            return true;

        default:
            return false;
    }
}
