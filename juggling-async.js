// Exercise 9 JUGGLING ASYNC
// Gets 3 URLs at the same time and prints each response in the order the URLs were given
// The requests can finish in any order so we store each result by its position and print once all 3 are back
// Source https://nodejs.org/api/http.html#httpgeturl-options-callback
// Source https://nodejs.org/api/stream.html#event-end

const http = require('http');

// slice(2) grabs every argument after the file name which here is the 3 URLs
const urls = process.argv.slice(2);

// results[0] holds the text from urls[0] and so on
const results = [];
// Counts finished requests and when it matches urls.length we print
let finished = 0;

function printResults() {
  results.forEach(function (text) {
    console.log(text);
  });
}

// index tells each request which slot in results belongs to it
function fetchUrl(index) {
  const request = http.get(urls[index], function (response) {
    response.setEncoding('utf8');

    let body = '';

    response.on('data', function (chunk) {
      body += chunk;
    });

    response.on('end', function () {
      // Putting the text in its own slot is what keeps the output in order
      results[index] = body;
      finished++;

      if (finished === urls.length) {
        printResults();
      }
    });

    response.on('error', console.error);
  });

  request.on('error', console.error);
}

// This starts all the requests at once and the loop does not wait for any of them
for (let i = 0; i < urls.length; i++) {
  fetchUrl(i);
}
