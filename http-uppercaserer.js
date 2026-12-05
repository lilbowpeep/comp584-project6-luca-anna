// Exercise 12 HTTP UPPERCASERER
// An HTTP server that takes POST requests and sends the body back in all caps
// The hint suggests the through2-map package but we used the built in Transform stream so nothing needs installing
// Source https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener
// Source https://nodejs.org/api/stream.html#class-streamtransform
// Source https://nodejs.org/api/stream.html#readablepipedestination-options

const http = require('http');
const { Transform } = require('stream');

const port = Number(process.argv[2]);

const server = http.createServer(function (req, res) {
  // Anything that is not a POST gets a 405 which means method not allowed
  if (req.method !== 'POST') {
    res.writeHead(405);
    return res.end('Send me a POST\n');
  }

  // A Transform stream sits in the middle of a pipe and changes the data as it goes through
  const upperCaser = new Transform({
    transform(chunk, encoding, done) {
      // chunk is raw bytes so we turn it into text first and then uppercase it
      // done(null text) means no error and passes the text to the next step
      done(null, chunk.toString().toUpperCase());
    }
  });

  // The data goes from the client into upperCaser and then back out to the client
  req.pipe(upperCaser).pipe(res);
});

server.listen(port);
