const express = require('express');
const app = express();
require('dotenv').config();
const connectDB = require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const ProductsRouter = require('./Routes/ProductsRouter');

connectDB();
const PORT = process.env.PORT || 8000;
app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/products', ProductsRouter);

app.get('/sanan', (req, res)=>{
    res.send('Hello from the backend server!');
})



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})