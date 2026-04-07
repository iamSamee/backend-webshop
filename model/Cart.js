const mongoose = require('mongoose');

const { Schema } = mongoose;

const CartSchema = new Schema(
  {
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: false
    },
    tool: [
        {
            id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Tool',
                required: false
            },
            quantity: {
                type: Number,
                default: 1,
            }
    }],
    lightSystem: [{
        type: String
    }],
    lightSystemAccessories: [{
        type: String
    }],
    magnification: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product.magnifications'
    },
    frameSize: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product.frameSize'
    },
    color: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product.colors'
    },
    engravementPrice: { type: Number },
    correctionGlassesPrice: {type: Number},
    extras: [
        {
            title: String,
            description: String,
            price: Number
        }
    ],
    totalPrice: {
        type: String,
    },
    
    // ✅ ADD THESE NEW FIELDS:
    quantity: {
        type: Number,
        default: 1
    },
    workingDistance: {
        type: Number,
        default: 25
    },
    engravementText: {
        type: String,
        default: ''
    },
    pupilarDistance: {
        left: { type: Number },
        right: { type: Number }
    },
    prescriptionFileName: {
        type: String,
        default: null
    },
    isFileUploaded: {
        type: Boolean,
        default: false
    },
    prescriptionCheckboxChecked: {
        type: Boolean,
        default: false
    }
  },
  {
    timestamps: true,
  }
);

CartSchema.index({ createdAt: 1 }, { expireAfterSeconds: 1296000 }); // 15 days

const Cart = mongoose.model('Cart', CartSchema);

module.exports = Cart;