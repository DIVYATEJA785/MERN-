const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.write("<h1>Node.js Web Server</h1>");
  res.write("<p>This page is served using JavaScript code running in Node.js.</p>");
  res.write("<ol>");
  res.write("<li>Browser sends a request to the server</li>");
  res.write("<li>Node.js receives the request</li>");
  res.write("</ol>");
  res.end();
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
