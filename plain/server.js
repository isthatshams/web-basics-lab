const http = require("http");
const notes = [
  { id: 1, title: "Task 1", body: "Test Body 1", createdAt: "2026-02-28T20:42:00.000Z" },
  { id: 2, title: "Task 2", body: "Test Body 2", createdAt: "2026-12-28T20:42:00.000Z" }
];


const server = http.createServer((req, res) => {

  if (req.method == "GET" && req.url === "/health") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify("Server is up"))
  }
  else if (req.method == "GET" && req.url === "/notes") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify(notes))
  }
  else if (req.method == "GET" && req.url.startsWith("/notes/")) {
    const id = Number(req.url.split("/")[2]);
    const result = notes.find(n => n.id === id);
    if (!result) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "application/json")
      res.end(JSON.stringify("Api not found"))
      return;
    }
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify(result))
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
