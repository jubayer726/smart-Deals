const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const app = express();
port = 3000;


//Middleware
app.use(cors());
app.use(express.json());
const logger = (req, res, next)=>{
  console.log('logging information');
  next();
}


const uri =
  "mongodb+srv://conceptual_DB:5B9EdSqlAYeJLm01@cluster0.t8kbwcq.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    const db = client.db("conceptual-DB");
    const modelCollection = db.collection("models");

    //find
    //findOne
    app.get("/models", async (req, res) => {
      const result =  await modelCollection.find().sort({created_at : "-1"}).limit(6).toArray();
      res.send(result);
    });

    //Allproduct
    app.get("/allproducts", async (req, res) => {
      const result =  await modelCollection.find().toArray();
      res.send(result);
    });

    //modelDetails APIs
    app.get('/models/:id', logger, async (req, res)=>{
      const {id} = req.params;
      const query = new ObjectId(id)
      const result = await modelCollection.findOne({_id: query})
      res.send(result)
    })

    //post method
    //insert
    //insertOne
    app.post('/models', async (req,  res)=>{
      const data = req.body;
      const result = await modelCollection.insertOne(data);
      res.send({
        success: true,
        result
      })
    })

    //put
    //updateOne
    //updatemany
    app.put('/models/:id', async (req, res)=>{
      const {id} = req.params;
      const data = req.body;
      // console.log(id, data);
      const query = new ObjectId(id)
      const filter = {_id : query} 
      const update = {
        $set:data
      }
      const result = await modelCollection.updateOne(filter, update)
      res.send({
        success: true,
        result
        
      })
    })

    //Delete
    //DeleteOne
    //Deletemany
    app.delete('/models/:id', async (req, res)=>{
      const {id} = req.params;
      const result = await modelCollection.deleteOne({_id: new ObjectId(id)})
      res.send(result)
    } )

    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Server is Running...");
});

app.listen(port, () => {
  console.log(`the server is running now ${port}`);
});
