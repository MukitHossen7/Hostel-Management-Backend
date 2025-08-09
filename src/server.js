require("dotenv").config();
const http = require("http");
const { connection } = require("./config/db");
const app = require("./app");

const server = http.createServer(app);
const port = process.env.PORT || 5000;
// Connect DB
connection();

server.listen(port, () => {
  console.log(`✅ Server is running on port ${port}`);
});
