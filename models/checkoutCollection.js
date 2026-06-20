// models/orderCollection.js
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: {
      fullName: {
        type: String,
        required: true,
        trim: true,
      },
      phoneNumber: {
        type: String,
        required: true,
        trim: true,
      },
      address: {
        type: String,
        required: true,
        trim: true,
      },
    },

    orderItems: {
      type: [orderItemSchema],
      required: true,
      validate: [(v) => v.length > 0, "Order must contain items"],
    },

    paymentMethod: {
      type: String,
      required: true,
      enum: ["COD", "BKASH", "NAGAD", "CARD", "PAYPAL"],
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);

