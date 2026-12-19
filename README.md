MyShell

A custom Node.js ES module command-line shell project.

1. Setup Shell (JavaScript)

mkdir myshell && cd myshell
git init
npm init -y
npm pkg set type=module
npm pkg set bin.myshell=./shell.js
touch shell.js


2. File Structure

myshell/
├── shell.js            # entry point
├── package.json        # ES modules, bin entry, npm scripts
├── README.md           # layout and roadmap checklist
├── src/
│   ├── repl.js         # readline loop, one line at a time
│   ├── tokenizer.js    # quotes and backslash escapes
│   ├── executor.js     # runs builtins or spawns external commands
│   ├── builtins.js     # exit, echo, pwd, cd, type
│   └── path.js         # PATH lookup
└── test/
    └── tokenizer.test.js


3. Run It

unzip myshell.zip && cd myshell
npm start        # or ./shell.js
npm test


4. package.json Notes

JSON Validation

Status: Valid JSON

My package.json is correctly structured.

Understanding package.json Properties

Property

Purpose

Status

$schema

Provides JSON editor validation/suggestions

Good

name

Project name

Good

version

Project version

Good

main

Main entry point

Good

scripts.start

Starts your shell

Good

scripts.test

Runs your tests

Good

type

Enables ES modules (import/export)

Good

bin

Defines the CLI executable

Good

5. Two Important Concepts

A. main vs bin

main: Identifies the package's main module when imported.

bin: Defines an executable command users can run after installing or linking the package.

B. Shebang

For the bin entry to work as a command-line executable, add this as the first line of shell.js:

#!/usr/bin/env node


Meaning: The shebang tells the operating system to execute the file using Node.js.
