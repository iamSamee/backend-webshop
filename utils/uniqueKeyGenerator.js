// Function to generate a unique filename
exports.generateUniqueFilename = () => {
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
  return uniqueSuffix;
};
