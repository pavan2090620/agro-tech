const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Farmer = require('./models/Farmer');


const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/agrotech')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


app.post('/register', async (req, res) => {
const farmer = new Farmer(req.body);
await farmer.save();
res.json({ message: "Farmer Registered Successfully" });
});


app.get('/', (req, res) => {
res.send("Agrotech Backend Running");
});


app.listen(5000, () => console.log('Server running on port 5000'));

