// Exercise 7 HTTP CLIENT
// Sends a GET request to a URL and prints each piece of data on its own line
// Source https://nodejs.org/api/http.html#httpgeturl-options-callback
// Source https://nodejs.org/api/stream.html#readablesetencodingencoding
// Source https://nodejs.org/api/stream.html#event-data

// The http module lets Node act like a browser asking a server for a page
const http = require('http');

const url = process.argv[2];

// When the server starts answering Node calls our function with the response
const request = http.get(url, function (response) {
  // The response is a stream so the data shows up in pieces called chunks
  // setEncoding makes each chunk a string instead of raw bytes
  response.setEncoding('utf8');

  // The data event fires once for every chunk and we print each one
  response.on('data', function (chunk) {
    console.log(chunk);
  });

  // This catches the connection breaking in the middle of the response
  response.on('error', console.error);
});

// This catches problems before there is a response like a bad URL
request.on('error', console.error);
