const {addProduct, updateProduct, getAllProduct, getOneProduct, deleteProduct} = require("../controller/productController")
const upload = require('../middleware/multer');

const router = require('express').Router();

router.post('/product', upload.array('images',4),addProduct);

router.get('/product', getAllProduct);

router.get('/product/:id', getOneProduct);

router.patch('/product/:id', upload.array('images', 4), updateProduct);

//router.delete('/product/:id', deleteProduct)


module.exports = router;