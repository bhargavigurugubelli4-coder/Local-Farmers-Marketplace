const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
customerName: {
type: String,
required: true
},
productName: {
type: String,
required: true
},
quantity: {
type: Number,
required: true
},
totalPrice: {
type: Number,
required: true
},
orderDate: {
type: Date,
default: Date.now
}
});

module.exports = mongoose.model("Order", orderSchema);
