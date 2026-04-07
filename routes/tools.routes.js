const express = require('express');
const { upload } = require('../middlewares/uploadHnadler')
const {
    createTool,
    updateTool,
    getAllTools,
    getToolDetails
} = require('../controller/tools.controller');

const toolsRouter = express.Router();

toolsRouter.post('/create',  upload.fields([
    { name: 'thumbnailImage', maxCount: 1 },
    { name: 'galleryImages', maxCount: 10 },
]), createTool);
toolsRouter.put('/update', updateTool);
toolsRouter.get('/get-all', getAllTools);
toolsRouter.get('/get/:toolId', getToolDetails);

module.exports = toolsRouter;
