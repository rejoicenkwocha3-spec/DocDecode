// Entry file for Hostinger Node.js hosting (hPanel -> Websites -> Node.js).
// Runs the production Next.js server on the port Hostinger provides.
const { createServer } = require("node:http");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, "0.0.0.0", () => {
    console.log(`DocDecode ready on port ${port}`);
  });
});
