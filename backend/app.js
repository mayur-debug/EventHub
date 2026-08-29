const express = require("express");

const cors = require("cors");

const cookieParser = require("cookie-parser");


const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");

const organizationRoutes =
  require("./routes/organizationRoutes");

const eventRoutes =
  require("./routes/eventRoutes");
  const eventRegistrationRoutes =
  require("./routes/eventRegistrationRoutes");

  const registrationRoutes =
  require("./routes/registrationRoutes");


const app = express();


// =========================
// MIDDLEWARE
// =========================

app.use(express.json());

app.use(cookieParser());


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


// =========================
// ROUTES
// =========================

app.use(
  "/api/auth",
  authRoutes
);


app.use(
  "/api/users",
  userRoutes
);


app.use(
  "/api/organizations",
  organizationRoutes
);


app.use(
  "/api/events",
  eventRoutes
);

app.use(
  "/api/event-registrations",
  eventRegistrationRoutes
);

app.use(
  "/api",
  registrationRoutes
);
// =========================
// TEST ROUTE
// =========================

app.get("/", (req, res) => {

  res.json({
    message: "EventHub API is running",
  });

});


module.exports = app;