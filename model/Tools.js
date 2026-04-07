const mongoose = require('mongoose');

const { Schema } = mongoose;

const ToolsSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    toolId: {
      type: String
    },
    thumbnailImage: {
      type: String,
      required: true
    },
    galleryImages: [{
      type: String,
      required: true,
    }],
    shortDescription: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    toolType: {
        type: String, 
    },
    price: { type: Number },
    tax: { type: Number },
  },
  {
    timestamps: true,
  }
);

const Tool = mongoose.model('Tool', ToolsSchema);

module.exports = Tool;
