const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection URL (localhost)
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

// Database & Collection
const dbName = "Mareesh";   // your DB name
const collectionName = "user";  // your collection name

// GET all users
app.get("/users", async (req, res) => {
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const users = await collection.find().toArray();
    res.json(users);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST new user
app.post("/users", async (req, res) => {
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Start server on port 5000
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
