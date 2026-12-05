// Exercise 13 HTTP JSON API SERVER
// An HTTP server with two GET routes that both take an ISO time in the URL like ?iso=2013-08-10T12:10:15.474Z
// /api/parsetime sends back the hour and minute and second as JSON
// /api/unixtime sends back the time in milliseconds as JSON
// Any other path gets a 404
// Source https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener
// Source https://nodejs.org/api/url.html#class-url
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime

const http = require('http');

const port = Number(process.argv[2]);

// Pulls the hour and minute and second out of a date in local time which is what learnyounode checks for
function parseTime(date) {
  return {
    hour: date.getHours(),
    minute: date.getMinutes(),
    second: date.getSeconds()
  };
}

// getTime gives the milliseconds since Jan 1 1970 which is called Unix time
function unixTime(date) {
  return { unixtime: date.getTime() };
}

const server = http.createServer(function (req, res) {
  // req.url is only the path and query so we give URL a fake host to make it a full address
  // The hint uses url.parse but Node marks that as deprecated so we used the URL class instead
  const url = new URL(req.url, 'http://localhost');
  const date = new Date(url.searchParams.get('iso'));

  let result;

  if (url.pathname === '/api/parsetime') {
    result = parseTime(date);
  } else if (url.pathname === '/api/unixtime') {
    result = unixTime(date);
  }

  // No matching route so we tell the client it does not exist
  if (!result) {
    res.writeHead(404);
    return res.end();
  }

  // Tell the client the reply is JSON and turn our object into a JSON string
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(result));
});

server.listen(port);
