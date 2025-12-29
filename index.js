const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.User_DB}:${process.env.User_pass}@practice-project.v8ms78w.mongodb.net/?appName=practice-project`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const database = client.db("coffeedb");
    const CoffeeCollection = database.collection("coffees");

    app.get('/coffees',async(req,res)=>{
        const result = await CoffeeCollection.find().toArray()
        res.send(result)
    })
    app.get('/coffees/:id',async(req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const result = await CoffeeCollection.findOne(query)
        res.send(result) 
    })
    app.post("/coffees", async (req, res) => {
      const newCoffee = req.body;
      const result = await CoffeeCollection.insertOne(newCoffee)
      res.send(result)
    });
    app.delete('/coffees/:id', async (req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const result = await CoffeeCollection.deleteOne(query)
        res.send(result)
        })
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("server is fully running");
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
