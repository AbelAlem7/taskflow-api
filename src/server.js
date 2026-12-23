import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Welcome to TaskFlow API",
        status: "running",
      }),
    );
  } else if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        status: "ok",
      }),
    );
  } else {
    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Route not found",
      }),
    );
  }
});
server.listen(PORT, () => {
  console.log(`TaskFlow API running on http://localhost:${PORT}`);
});
