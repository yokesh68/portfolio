const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://yokeshintern12:yokesh_12@cluster0.y688a0o.mongodb.net/',)
    .then(() => console.log('Connected to MongoDB'))
   
    
app.use('/api/tasks', taskRoutes);
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});