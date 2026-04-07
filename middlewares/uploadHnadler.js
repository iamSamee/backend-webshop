const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { generateUniqueFilename } = require('../utils/uniqueKeyGenerator');

// Set up multer for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads'); // Set the destination folder
  },
  filename: (req, file, cb) => {
    const uniqueFilename = generateUniqueFilename();
    const fileExtension = path.extname(file.originalname);
    cb(null, uniqueFilename + fileExtension);
  },
});

const upload = multer({ storage: storage });

// Function to delete a file
const deleteFile = (filename) => {
  const filePath = path.join('uploads', filename);

  fs.unlink(filePath, (err) => {
    if (err) {
      console.error('Error deleting file:', err);
    } else {
      console.log('File deleted successfully');
    }
  });
};

module.exports = { upload, deleteFile };
