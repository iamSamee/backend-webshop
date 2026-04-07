const express = require('express');
const { createProduct, updateProduct, getProductDetails, getAllProducts, getAllProductTools } = require('../controller/product.controller');
const { upload } = require('../middlewares/uploadHnadler');

const productRouter = express.Router();

productRouter.post('/create', upload.fields([
    { name: 'thumbnailImage', maxCount: 1 },
    { name: 'galleryImages', maxCount: 10 },
    { name: 'magnificationImage', maxCount: 10 },
    { name: 'lightSystemImage', maxCount: 10 },
    { name: 'colorImage', maxCount: 10 },
    {name: 'lightSystemAccessoriesImage', maxCount: 10}
]), createProduct);
productRouter.put('/update', updateProduct);
productRouter.post('/get-product-tools', getAllProductTools);
productRouter.get('/get-all', getAllProducts);
productRouter.get('/get/:productId', getProductDetails);

module.exports = productRouter;
