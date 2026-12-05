// Exercise 5 FILTERED LS
// Lists the files in a folder that end with the extension we are given
// Source https://nodejs.org/api/fs.html#fsreaddirpath-options-callback
// Source https://nodejs.org/api/path.html#pathextnamepath

const fs = require('fs');
// path is a built in module with helpers for file names
const path = require('path');

const folder = process.argv[2];
// The extension comes in as md but path.extname returns .md so we add the dot here
const wantedExt = '.' + process.argv[3];

// readdir gives us an array of every file name in the folder
fs.readdir(folder, function (err, files) {
  if (err) {
    return console.error(err);
  }

  files.forEach(function (file) {
    // path.extname of notes.md is .md and a file with no extension gives an empty string
    if (path.extname(file) === wantedExt) {
      console.log(file);
    }
  });
});
