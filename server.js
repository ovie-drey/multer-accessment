const express = require('express')
const app = express() 
require('./config/database')

const PORT = 1111
const ProductRouter = require('./routes/productRouter')

app.use(express.json());
app.use(ProductRouter)





app.listen(PORT,()=>{
    console.log(`server listening to ${PORT} `);
    
})