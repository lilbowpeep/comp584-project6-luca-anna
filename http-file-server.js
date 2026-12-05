// Exercise 11 HTTP FILE SERVER
// An HTTP server that answers every request with the contents of one file
// We stream the file so it goes out in pieces instead of loading the whole thing into memory first
// Source https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener
// Source https://nodejs.org/api/fs.html#fscreatereadstreampath-options
// Source https://nodejs.org/api/stream.html#readablepipedestination-options

const http = require('http');
const fs = require('fs');

const port = Number(process.argv[2]);
const filePath = process.argv[3];

// This runs for every request and req is what the client sent while res is our reply
const server = http.createServer(function (req, res) {
  // 200 means the request worked and the content type says it is plain text
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // createReadStream opens the file as a stream and pipe sends each chunk straight to the client
  // pipe also ends the response for us when the file is done
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port);
