// Exercise 4 MY FIRST ASYNC I/O
// Same job as exercise 3 but asynchronous
// Source https://nodejs.org/api/fs.html#fsreadfilepath-options-callback

const fs = require('fs');

const filePath = process.argv[2];

// readFile does not wait for the file and Node keeps running the rest of the program
// When the file is ready Node calls the function we pass in which is called a callback
// Passing utf8 gives us text right away so we can skip toString
fs.readFile(filePath, 'utf8', function (err, contents) {
  // Node callbacks get the error first and if there is one we print it and stop
  if (err) {
    return console.error(err);
  }

  const newlineCount = contents.split('\n').length - 1;
  console.log(newlineCount);
});

// Any code down here would run before the callback because the file is still loading
