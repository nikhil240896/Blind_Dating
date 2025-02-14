const express = require("express");
const cors = require("cors");
const http = require("http");
const bodyParser = require("body-parser");
const { env } = require("./src/environment/environment");
const routes = require("./route");
const mongoose = require("./src/app/db/mongoose");
const port = process.env.PORT || 3000;

const { MongoClient } = require("mongodb");

const passport = require("passport");
const session = require("express-session");
const app = express();
app.use(express.json());
const server = http.createServer(app);
const path = require("path");
app.use(cors("*"));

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

const localURI = "mongodb://localhost:27017/mydb";
const cloudURI = "mongodb+srv://priyankakridemo93:c8cfRdrj8wcLog9U@cluster0.wwro7.mongodb.net/communityWebAPP";
async function migrateData() {
    const localClient = new MongoClient(localURI);
    const cloudClient = new MongoClient(cloudURI);
    try {
        // Connect to both databases
        await localClient.connect();
        await cloudClient.connect();
        console.log("Connected to both databases");
        // Get database instances
        const localDB = localClient.db("communityWebAPP");
        const cloudDB = cloudClient.db("communityWebAPP");
        // Get all collections
        const collections = await localDB.listCollections().toArray();
        for (const collectionInfo of collections) {
            const collectionName = collectionInfo.name;
            console.log(`Migrating collection: ${collectionName}`);
            const localCollection = localDB.collection(collectionName);
            const cloudCollection = cloudDB.collection(collectionName);
            // Fetch all documents
            const documents = await localCollection.find().toArray();
            if (documents.length > 0) {
                // Insert into cloud database
                await cloudCollection.insertMany(documents);
                console.log(`Migrated ${documents.length} documents to ${collectionName}`);
            } else {
                console.log(`No documents found in ${collectionName}`);
            }
        }
        console.log("Migration completed successfully!");
    } catch (error) {
        console.error("Error during migration:", error);
    } finally {
        await localClient.close();
        await cloudClient.close();
        console.log("Connections closed");
    }
}
// Run the migration
// migrateData();

server.listen(port, '0.0.0.0', () => {
  console.log(`server is running on port ${port}`);
});

module.exports = { server };
