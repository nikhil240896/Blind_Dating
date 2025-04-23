const express = require("express");
const cors = require("cors");
const http = require("http");
const cron = require("node-cron");
const bodyParser = require("body-parser");
const { env } = require("./src/environment/environment");
const { createGroups } = require("./src/app/modules/admin/restaurant/groupusers/business/groupusers.business");
const { assignRestaurantsToGroups } = require("./src/app/modules/admin/restaurant/restaurantAssignment/business/restaurantAssignment.business");
const { groupUngroupedUsers } = require("./src/app/modules/admin/restaurant/ungroupedUsersGroup/business/ungroupedUsersGroup.business");
const routes = require("./route");
const mongoose = require("./src/app/db/mongoose");
const port = process.env.PORT || 3000;

const passport = require("passport");
const session = require("express-session");
const app = express();
app.use(express.json());

const socketHandler = require("./src/socket/socket");
const server = http.createServer(app);
socketHandler(server);


const path = require("path");

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

// Session Middleware (use express-session)
app.use(
  session({
    secret: "your-secret-key", // secret key for signing session ID cookies
    resave: false, // forces the session to be saved back to the store
    saveUninitialized: true, // forces a session that is uninitialized to be saved to the store
    cookie: { secure: false }, // set `secure: true` if you're using HTTPS
  })
);

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Serialize the user into the session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize the user from the session
passport.deserializeUser((user, done) => {
  done(null, user);
});

app.use(express.json());

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  try {
    return res.status(200).send("server is running");
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

// Mapping all modules path and path-handler
routes.map((route) => {
  console.log(`Registering route: ${route.path}`); // Log the route being registered
  app.use(route.path, route.handler);
});

// runs every Wednesday at 12:00 AM
cron.schedule("17 15 * * 4",  // "0 0 * * 3"  "* * * * *"  "46 13 * * 2"
  async () => {
    try {
      //console.log("Running createGroups cron job at", new Date().toLocaleString());
      //await createGroups();
    } catch (error) {
      console.error("Error executing assign function:", error);
    }
  },
  {
    timezone: "Asia/Kolkata", // Setting time zone to IST
  }
);

cron.schedule("* * * * *",  // "* * * * *"  "38 12 * * 2"
  async () => {
    try {
      //await groupUngroupedUsers();
    } catch (error) {
      console.error("Error executing assign function:", error);
    }
  },
  {
    timezone: "Asia/Kolkata", // Setting time zone to IST
  }
);

// runs every Wednesday at 9:45 AM
cron.schedule("* * * * *",  // "45 9 * * 3"   "3 15 * * 2"
  async () => {
    try {
      //await assignRestaurantsToGroups();
    } catch (error) {
      console.error("Error executing assign function:", error);
    }
  },
  {
    timezone: "Asia/Kolkata", // Setting time zone to IST
  }
);

server.listen(port, '0.0.0.0', () => {
  console.log(`server is running on port ${port}`);
});

module.exports = { server };
