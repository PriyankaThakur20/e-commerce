import mongoose from 'mongoose';
import Product from './Product.js';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: { type: String, required: true },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: { type: String, required: true }
}, {
  timestamps: true
});

// Ensure a user can only review a product once
reviewSchema.index({ user: 1, product: 1 }, { unique: true });

// Static method to calculate average rating and number of reviews
reviewSchema.statics.calculateAverageRating = async function (productId) {
  const stats = await this.aggregate([
    { $match: { product: productId } },
    {
      $group: {
        _id: '$product',
        numOfReviews: { $sum: 1 },
        ratings: { $avg: '$rating' }
      }
    }
  ]);

  try {
    if (stats.length > 0) {
      await Product.findByIdAndUpdate(productId, {
        ratings: Math.round(stats[0].ratings * 10) / 10,
        numOfReviews: stats[0].numOfReviews
      });
    } else {
      await Product.findByIdAndUpdate(productId, {
        ratings: 0,
        numOfReviews: 0
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// Update product rating after saving review
reviewSchema.post('save', async function () {
  await this.constructor.calculateAverageRating(this.product);
});

// Update product rating before review deletion
reviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    await doc.constructor.calculateAverageRating(doc.product);
  }
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;
