const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => res.send('Hello World!!!!!!!!!!!!'));

// hobby_groups

// O0zcgG5h4Und9tui

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.USER_BD}:${process.env.PASSWORD_BD}@cluster0.lvqirhw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
    // await client.connect();
    const groupsCollection = client.db('groupsDB').collection('groups');
    app.get('/groups', async (_req, res) => {
      const cursor = await groupsCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/groups/:id', async (req, res) => {
      try {
        const group = await groupsCollection.findOne({
          _id: new ObjectId(req.params.id),
        });
        if (!group) {
          return res.status(404).json({ error: 'Group not found' });
        }
        res.json(group);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // POST new group
    app.post('/groups', async (req, res) => {
      const newGroups = req.body;
      console.log(newGroups);

      const result = await groupsCollection.insertOne(newGroups);
      res.send(result);
    });

    app.patch('/groups/:id', async (req, res) => {
      try {
        const result = await groupsCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: req.body }
        );
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    app.put('/groups/:id', async (req, res) => {
      const { id } = req.params;
      const updatedGroup = req.body;

      const result = await groupsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedGroup }
      );

      res.send(result);
    });

    app.patch('/groups/:id', async (req, res) => {
      try {
        const result = await groupsCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: req.body }
        );
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // DELETE group by id
    app.delete('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };

      const result = await groupsCollection.deleteOne(query);
      res.send(result);
    });
    // Send a ping to confirm a successful connection
    // await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => console.log(`Server running on port ${port}`));
