const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const Product = require('./models/Product');
const productRoutes = require('./routes/productRoutes');

app.use('/api', productRoutes);
mongoose.connect('mongodb://localhost:27017/shop', {

    useNewUrlParser: true,
    useUnifiedTopology: true
}); 

app.use(cors());
app.use(express.json());    

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});     

