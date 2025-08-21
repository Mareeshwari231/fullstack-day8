const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "Mareesh";

app.get("/users", async (req, res) => {
  try {
    await client.connect();
    const db = client.db(dbName);
    const users = await db.collection("user").find().toArray();
    res.json(users);
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

app.listen(5000, () => console.log("🚀 API running on http://localhost:5000"));
