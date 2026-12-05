// Exercise 10 TIME SERVER
// A TCP server that sends back the date and time as YYYY-MM-DD hh:mm and then closes the connection
// TCP is the lower level connection that HTTP runs on so there are no headers here just raw text
// Source https://nodejs.org/api/net.html#netcreateserveroptions-connectionlistener
// Source https://nodejs.org/api/net.html#socketenddata-encoding-callback
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart

const net = require('net');

// learnyounode gives us the port number as the first argument
const port = Number(process.argv[2]);

// Turns 7 into 07 so every part of the date is 2 digits
function twoDigits(n) {
  return String(n).padStart(2, '0');
}

function currentTime() {
  const d = new Date();
  // getMonth starts at 0 for January so we add 1
  return d.getFullYear() + '-' +
    twoDigits(d.getMonth() + 1) + '-' +
    twoDigits(d.getDate()) + ' ' +
    twoDigits(d.getHours()) + ':' +
    twoDigits(d.getMinutes());
}

// The function runs once for every new connection and socket is the open line to whoever connected
const server = net.createServer(function (socket) {
  // end sends the text and closes the connection in one step
  socket.end(currentTime() + '\n');
});

// listen starts the server and nothing can connect until this runs
server.listen(port);
