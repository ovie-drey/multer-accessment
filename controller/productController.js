const productModel = require('../models/productModels')
const fs = require('fs')

exports.addProduct = async (req, res) => {

    try {
        const {productName, description, quantity, price} = req.body
        const productExist = await productModel.findOne({productName});
        if (productExist) {
            return res.status(400).json({
                message: 'product already exist'
            })
        }

        const files = req.files;
        const imagePaths = files.map((element)=>element.path)
        
        const product = new productModel({
            productName,
            description,
            quantity,
            price,
            images: imagePaths
        })
        product.save()
        res.status(201).json({
            message: 'product successfully created',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.getAllProduct = async (req, res) => {
    try {
        const allproduct = await productModel.find()
        res.status(200).json({
            message: `All product in the database and the total is :${allproduct.length}`,
        })


    } catch (error) {
        res.status(500).jsom({
            message: error.message
        })
    }
}

exports.getOneProduct = async (req,res) => {

    try {
        const {id} = req.params
        const product = await productModel.findById(id)
        
        if (!product) {
            return res.status(404).json({
                message: "product not found"
            })
        }
        res.status(200).json({
            message: 'product found',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.updateProduct = async (req, res) =>{
        try {
            const {productName, description, quantity, price} = req.body;
            const productId = req.body;

            const product= await productModel.findById(productId);

            if(!product) {
                return res.status(404).json({
                    message: 'product not found'
                })
            };
            const data = {
                productName : productName || product,
                productName,
                description: description || product,
                description,
                quantity: quantity || product,
                quantity,
                price: price || product.price,
                images: product.images 
            };
            const oldFilePaths = product.images;
            const imagePaths = req.files.map((element)=> element.path);

            if (req.files && req.files[0]) {
                oldFilePaths.forEach((element) => {
                    const fileCheck = FileSystem.existsSync(element)
                    
                })
                data.images = imagePaths;
            }

            const updatedProduct = await productModel.findByIdAndUpdate
            (product, data, {new: true})
           
            res.status(200).json({
                message: 'product updated Succesfully',
                data: updatedProduct
            })
        } catch (error) {
            res.status(500).json({
                message: error.message
            })
        }

    };




    