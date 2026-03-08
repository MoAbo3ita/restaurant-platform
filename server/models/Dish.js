// ========================================
// GOURMET HAVEN - DISH MODEL
// ========================================

const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a dish name'],
        trim: true,
        maxlength: [100, 'Name cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price'],
        min: [0, 'Price cannot be negative']
    },
    originalPrice: {
        type: Number,
        min: [0, 'Original price cannot be negative'],
        default: null
    },
    images: [{
        type: String,
        required: true
    }],
    ingredients: [{
        type: String
    }],
    spicyLevel: {
        type: Number,
        min: 0,
        max: 3,
        default: 0
    },
    prepTime: {
        type: String,
        default: '20-30 min'
    },
    calories: {
        type: Number,
        default: null
    },
    tags: [{
        type: String,
        enum: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Spicy', 'Chef\'s Choice', 
               'Bestseller', 'New', 'Popular', 'Healthy', 'Premium', 'Signature']
    }],
    isAvailable: {
        type: Boolean,
        default: true
    },
    isPopular: {
        type: Boolean,
        default: false
    },
    isNew: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    orderCount: {
        type: Number,
        default: 0
    },
    options: {
        sizes: [{
            name: String,
            priceModifier: Number
        }],
        extras: [{
            name: String,
            price: Number
        }]
    },
    nutritionalInfo: {
        protein: Number,
        carbs: Number,
        fat: Number,
        fiber: Number
    }
}, {
    timestamps: true
});

// Indexes for search and filtering
dishSchema.index({ name: 'text', description: 'text', ingredients: 'text' });
dishSchema.index({ category: 1, isAvailable: 1 });
dishSchema.index({ isPopular: 1, rating: -1 });
dishSchema.index({ price: 1 });
dishSchema.index({ tags: 1 });

// Virtual for discount percentage
dishSchema.virtual('discountPercentage').get(function() {
    if (this.originalPrice && this.originalPrice > this.price) {
        return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
    }
    return 0;
});

// Method to update rating
dishSchema.methods.updateRating = async function(newRating) {
    this.reviewCount += 1;
    this.rating = ((this.rating * (this.reviewCount - 1)) + newRating) / this.reviewCount;
    await this.save();
};

module.exports = mongoose.model('Dish', dishSchema);
