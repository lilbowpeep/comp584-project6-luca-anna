// Exercise 3 MY FIRST I/O
// Reads a file and prints how many new lines it has
// This version is synchronous so the program waits for the file before moving on
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// require loads a module and fs is the built in file system module
const fs = require('fs');

// learnyounode passes the file path as the first argument
const filePath = process.argv[2];

// readFileSync gives back a Buffer which is raw bytes and toString turns it into text
const contents = fs.readFileSync(filePath).toString();

// split breaks the text apart at every new line
// a file with 3 pieces only has 2 breaks between them so we subtract 1
const newlineCount = contents.split('\n').length - 1;

console.log(newlineCount);
