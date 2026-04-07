const AsyncHandler = require('express-async-handler');
const Tools = require('../model/Tools');
const fs = require('fs');
const { uploadFileToS3 } = require('../utils/S3');
const { deleteFile } = require('../middlewares/uploadHnadler');

exports.createTool = AsyncHandler(async (req, res) => {
  const { body, files } = req;

  let thumbnailUrl = '';
  const galleryUrls = [];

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


  const createdTool = await Tools.create({ 
    ...body,
    thumbnailImage: thumbnailUrl,
    galleryImages: galleryUrls,
  });
  res.status(201).json({
    status: 'success',
    message: 'Tool created successfully',
    data: createdTool,
  });
});

exports.updateTool = AsyncHandler(async (req, res) => {
  const { body } = req;
  const { toolId } = body;
  const updatedTool = await Tools.findOneAndUpdate({ _id: toolId }, { ...body }, { new: true });
  if (!updatedTool) {
    res.status(400).json({
      status: 'error',
      message: 'Tool not found',
      data: updatedTool,
    });
  } else
    res.status(200).json({
      status: 'success',
      message: 'Tool updated successfully',
      data: updatedTool,
    });
});

exports.getToolDetails = AsyncHandler(async (req, res) => {
  const { toolId } = req.params;

  // check if exist
  const product = await Tools.findById(toolId);
  if (!product) {
    throw new Error('This tool does not exist');
  }
  res.status(200).json({
    status: 'success',
    message: 'Tool fetched successfully',
    data: product,
  });
});

exports.getAllTools = AsyncHandler(async (req, res) => {
  const tools = await Tools.find();
  if (!tools) {
    throw new Error('This tool does not exist');
  }
  res.status(200).json({
    status: 'success',
    message: 'Tools fetched successfully',
    data: tools,
  });
});