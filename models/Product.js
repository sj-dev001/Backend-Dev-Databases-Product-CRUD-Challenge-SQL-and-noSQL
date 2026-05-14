const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
  },
  category: {
    type: String,
    default: '',
  },
  inStock: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model('Product', productSchema);
