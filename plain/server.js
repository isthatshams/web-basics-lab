const http = require("http");
const health = [
  { id: "1", name: "health1" },
  { id: "2", name: "health2" }
];


const server = http.createServer((req, res) => {

  if (req.method == "GET" && req.url === "/health") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify(health))
  }
  else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify("Api not found"))
  }
})

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
