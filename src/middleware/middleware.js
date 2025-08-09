const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const middleware = [
  express.json(),
  express.urlencoded({ extended: true }),
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://b10a12-final-project-ffb43.web.app",
    ],
    credentials: true,
    optionsSuccessStatus: 200,
  }),
  cookieParser(),
];

module.exports = middleware;
