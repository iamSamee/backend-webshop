const mongoose = require('mongoose');

const { Schema } = mongoose;

const ProductSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    thumbnailImage: {
        type: String,
        required: true
    },
    galleryImages: [{
      type: String,
      required: true,
    }],
    description: {
      type: String,
      required: true,
    },
    magnifications: [
        {
            image: {
                type: String,
                required: true,
            },
            description: {
                type: String,
                required: true,
            },
            title: {type: String},
            price: {type: Number}
        }
    ],
    frameSize: [
        {
            _id: { type: Schema.Types.ObjectId, auto: true },
            image: {
                type: String,
                required: true,
            },
            title: {type: String}
        }
    ],
    //colors: [{type: String}],
    lightSystem: [
        {
            title: {
                type: String,
                required: false,
            },
            image: {
                type: String,
                required: false,
            },
            description: {
                type: String,
                required: true,
            },
            price: {
                type: Number,
                required: true,
            }
        }
    ],
    lightSystemAccessories: [
        {
            title: {
                type: String,
                required: false,
            },
            image: {
                type: String,
                required: false,
            },
            description: {
                type: String,
                required: true,
            },
            price: {
                type: Number,
                required: true,
            },
            type: {
                type: String,
                required: true
            }
        }
    ],
    engravementPrice: {type: Number},
    quantity: {
      type: Number,
      required: true,
    },
    correctionGlassesPrice: {type: Number},
    colors: [{
        title: {type: String},
        price: {type: Number},
        image:  {type: String},
		lightSystemImages: [{
            type: {type: String},
            image:  {type: String},
        }]
    }],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;
