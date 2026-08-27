const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const organizationRoutes = require(
  "./routes/organizationRoutes"
);
const eventRoutes = require("./routes/eventRoutes");

const app = express();

/* ================================
   MIDDLEWARE
================================ */

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());

/* ================================
   DEBUG MIDDLEWARE
================================ */

app.use((req, res, next) => {
  console.log("=================================");
  console.log("METHOD:", req.method);
  console.log("URL:", req.originalUrl);
  console.log(
    "CONTENT-TYPE:",
    req.headers["content-type"]
  );
  console.log("BODY:", req.body);
  console.log("=================================");

  next();
});

/* ================================
   HEALTH CHECK
================================ */

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EventHub API is running",
  });
});

/* ================================
   ROUTES
================================ */

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use(
  "/api/organizations",
  organizationRoutes
);

app.use("/api/events", eventRoutes);

/* ================================
   EXPORT
================================ */

module.exports = app;