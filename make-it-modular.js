// Exercise 6 MAKE IT MODULAR
// Same output as exercise 5 but the filtering lives in mymodule.js
// Source https://nodejs.org/api/modules.html#requireid

// The ./ tells Node to look for a file in this folder instead of a built in module
const filterByExtension = require('./mymodule.js');

const folder = process.argv[2];
const ext = process.argv[3];

filterByExtension(folder, ext, function (err, list) {
  if (err) {
    return console.error('There was an error', err);
  }

  list.forEach(function (file) {
    console.log(file);
  });
});
