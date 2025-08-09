const express = require("express");
const middleware = require("./middleware/middleware");
const router = require("./routes");
const app = express();

// Middleware
app.use(middleware);
app.use(router);

// Root route
app.get("/", (req, res) => {
  res.send("Hostel Management System is running");
});

module.exports = app;
