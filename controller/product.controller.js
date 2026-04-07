const AsyncHandler = require('express-async-handler');
const Products = require('../model/Products');
const Tools = require('../model/Tools');
const { uploadFileToS3 } = require('../utils/S3');
const fs = require('fs');
const { deleteFile } = require('../middlewares/uploadHnadler');

exports.createProduct = AsyncHandler(async (req, res) => {
    const { body, files } = req;
    let thumbnailUrl = '';
    const galleryUrls = [];
    const colorUrls = [];
    const magnificationUrls = [];
    const frameSizeUrls = [];
    const lightSystemUrls = [];
    const lightSystemAccessoryUrls = [];

    // Handle thumbnail image upload
    if (files['thumbnailImage'] && files['thumbnailImage'][0]) {
        const file = files['thumbnailImage'][0];
        const fileContent = fs.readFileSync(file.path);
        thumbnailUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
        deleteFile(file.filename);
    }

    // Handle gallery images upload
    if (files['galleryImages']) {
        await Promise.all(files['galleryImages'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            galleryUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }

    // Handle magnification images upload
    if (files['magnificationImage']) {
        await Promise.all(files['magnificationImage'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            magnificationUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }


    // Handle frame size images upload
    if (files['frameSizeImage']) {
        await Promise.all(files['frameSizeImage'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            frameSizeUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }

    // Handle light system images upload
    if (files['lightSystemImage']) {
        await Promise.all(files['lightSystemImage'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            lightSystemUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }

    // Handle light system images upload
    if (files['colorImage']) {
        await Promise.all(files['colorImage'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            colorUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }

    // Handle light system accessory images upload
    if (files['lightSystemAccessoriesImage']) {
        await Promise.all(files['lightSystemAccessoriesImage'].map(async (file) => {
            const fileContent = fs.readFileSync(file.path);
            const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
            lightSystemAccessoryUrls.push(fileUrl);
            deleteFile(file.filename);
        }));
    }

    // Mapping URLs to fields with descriptions, titles, etc.
    const magnifications = magnificationUrls.map((el, idx) => ({
        image: el,
        description: body.magnificationDescription[idx] ?? "",
        title: body.magnificationTitle[idx] ?? "",
        price: body.magnificationPrice[idx] ?? "",
    }));

    const frameSizes = frameSizeUrls.map((el, idx) => ({
        image: el,
        title: body.frameSizeTitle[idx] ?? "",
    }));


    const lightSystems = lightSystemUrls.map((el, idx) => ({
        image: el,
        title: body.lightSystemTitle[idx] ?? "",
        price: body.lightSystemPrice[idx] ?? "",
        description: body.lightSystemDescription[idx] ?? "",
        shortDescription: body.lightSystemShortDescription[idx] ?? "",
    }));
    const lightSystemAccessories = lightSystemAccessoryUrls.map((el, idx) => ({
        image: el,
        title: body.lightSystemAccessoriesTitle[idx] ?? "",
        description: body.lightSystemDescription[idx] ?? "",
        shortDescription: body.lightSystemAccessoriesShortDescription[idx] ?? "",
        price: body.lightSystemAccessoriesPrice[idx] ?? "",
        type: body.lightSystemAccessoriesType[idx] ?? "",
    }));

    const colors = colorUrls.map((el, idx) => ({
        image: el,
        title: body.colorTitle[idx] ?? "",
        price: body.colorPrice[idx] ?? "",
		lightSystemImages: body.colorLightSystemImages
        ? JSON.parse(body.colorLightSystemImages[idx])
        : [],
    }));

    // All file uploads completed; now create the product
    const productData = {
        ...body,
        thumbnailImage: thumbnailUrl,
        galleryImages: galleryUrls,
        magnifications: magnifications,
        frameSize: frameSizes,
        lightSystem: lightSystems,
        lightSystemAccessories: lightSystemAccessories,
        colors: colors
    };

    const product = await Products.create(productData);

    res.status(201).json({
        status: 'success',
        message: 'Product created successfully',
        data: product,
    });
});

exports.updateProduct = AsyncHandler(async (req, res) => {
    const { body } = req;
    const { productId } = body;
    const updatedProduct = await Products.findOneAndUpdate({ _id: productId },{ ...body }, {new: true});
    if(!updatedProduct) {
        res.status(400).json({
            status: 'ferror',
            message: 'Product could not updated',
            data: updatedProduct,
          });
    } else
    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: updatedProduct,
    });
});

exports.getProductDetails = AsyncHandler(async (req, res) => {
  const { productId } = req.params;
  // check if exist
  const product = await Products.findById(productId);
  if (!product) {
    throw new Error('This product does not exist');
  }


  res.status(201).json({
    status: 'success',
    message: 'Product fetched successfully',
    data: product,
  });
});

exports.getAllProducts = AsyncHandler(async (req, res) => {
    // check if exist
    const products = await Products.find();
  
    res.status(201).json({
      status: 'success',
      message: 'Products fetched successfully',
      data: products,
    });
  });

  exports.getAllProductTools = AsyncHandler(async (req, res) => {
    // check if exist
    const { type } = req.body;
    const tools = await Tools.find({toolType: type });

    res.status(201).json({
      status: 'success',
      message: 'Products fetched successfully',
      data: tools,
    });
  });