// Helper module for exercise 6 MAKE IT MODULAR
// Holds the filter logic from exercise 5 so another file can use it
// Source https://nodejs.org/api/modules.html#moduleexports
// Source https://nodejs.org/api/fs.html#fsreaddirpath-options-callback
// Source https://nodejs.org/api/path.html#pathextnamepath

const fs = require('fs');
const path = require('path');

// The lesson says the function has to take a folder then an extension then a callback
// On an error we call callback(err) and on success we call callback(null list)
// This matches how Node functions report errors so the caller can handle it the usual way
function filterByExtension(folder, ext, callback) {
  fs.readdir(folder, function (err, files) {
    // Send the error back to the caller and stop since they should decide what to do with it
    if (err) {
      return callback(err);
    }

    // filter keeps only the files where the check returns true
    const matches = files.filter(function (file) {
      return path.extname(file) === '.' + ext;
    });

    // null in the first spot means there was no error
    callback(null, matches);
  });
}

// module.exports is what another file gets back when it requires this one
module.exports = filterByExtension;
