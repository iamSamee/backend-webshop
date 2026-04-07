const mongoose = require('mongoose');

const { Schema } = mongoose;

const InvoicesSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: false
    },
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart',
    },
    tool: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tool',
        required: false
    },
    surname: {
        type: String,
        required: true,
    },
    labName: {
        type: String,
        required: true,
    },
    street: {
        type: String,
        required: true,
    },
    streetNumber: {
        type: String,
        required: false,
    },
    zipCode: {
        type: String,
        required: true,
    },
    town: {
        type: String,
        required: false,
    },
    country: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    prefferedDistributor: {
        type: String,
        required: false,
    },
    orderDetails: {
        type: String,
        required: false,
    },
    pupilarDistance: {
        left: {
            type: Number,
        },
        right: {
            type: Number,
        },
        pdTotal: {
            type: Number,
        },
    },

    workingDistance: {
        type: String,
        required: true
    },
    selfie: {
        type: String,
        required: false
    },
    prescription: {
        type: String,
        required: false
    },
    taxRate: {
        type: Number
    },
    engravementText: {
        type: String
    }
  },
  {
    timestamps: true,
  }
);

const Invoices = mongoose.model('Invoices', InvoicesSchema);

module.exports = Invoices;