// Exercise 8 HTTP COLLECT
// Downloads everything from a URL then prints the character count and then the full text
// The hint suggests the bl or concat-stream packages but we used plain Node so nothing needs installing
// Source https://nodejs.org/api/http.html#httpgeturl-options-callback
// Source https://nodejs.org/api/stream.html#event-end

const http = require('http');

const url = process.argv[2];

const request = http.get(url, function (response) {
  response.setEncoding('utf8');

  // We need the full length so we save every chunk instead of printing it right away
  let allData = '';

  response.on('data', function (chunk) {
    allData += chunk;
  });

  // The end event fires once after the last chunk so now allData is complete
  response.on('end', function () {
    console.log(allData.length);
    console.log(allData);
  });

  response.on('error', console.error);
});

request.on('error', console.error);
