import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  discountPrice: { type: Number, default: 0 },
  category: {
    type: String,
    required: true,
    enum: [
      'Men Clothing', 'Women Clothing', 'Boys Clothing', 'Girls Clothing',
      'Kids Clothing', 'Winter Wear', 'Summer Wear', 'Casual Wear',
      'Formal Wear', 'Sports Wear', 'Ethnic Wear'
    ]
  },
  gender: {
    type: String,
    required: true,
    enum: ['Men', 'Women', 'Kids', 'Unisex']
  },
  brand: { type: String, required: true, trim: true },
  sizes: [{
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  }],
  colors: [{ type: String }],
  stock: { type: Number, required: true, min: 0, default: 0 },
  images: [{ type: String, required: true }],
  ratings: { type: Number, default: 0, min: 0, max: 5 },
  numOfReviews: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  bestSeller: { type: Boolean, default: false }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);
export default Product;
