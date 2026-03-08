// ========================================
// GOURMET HAVEN - OFFER MODEL
// ========================================

const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an offer title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: true,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['percentage', 'fixed', 'free_delivery', 'buy_x_get_y'],
        required: true
    },
    value: {
        type: Number,
        required: function() {
            return this.type === 'percentage' || this.type === 'fixed';
        },
        min: 0
    },
    minOrder: {
        type: Number,
        default: 0
    },
    maxDiscount: {
        type: Number,
        default: null
    },
    applicableCategories: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    }],
    applicableDishes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dish'
    }],
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    usageLimit: {
        type: Number,
        default: null
    },
    usageCount: {
        type: Number,
        default: 0
    },
    perUserLimit: {
        type: Number,
        default: 1
    },
    isActive: {
        type: Boolean,
        default: true
    },
    image: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

// Index for active offers
offerSchema.index({ isActive: 1, startDate: 1, endDate: 1 });
offerSchema.index({ code: 1 });

// Method to check if offer is valid
offerSchema.methods.isValid = function() {
    const now = new Date();
    return this.isActive && 
           now >= this.startDate && 
           now <= this.endDate &&
           (!this.usageLimit || this.usageCount < this.usageLimit);
};

// Method to calculate discount
offerSchema.methods.calculateDiscount = function(subtotal) {
    if (!this.isValid()) return 0;
    
    if (subtotal < this.minOrder) return 0;
    
    let discount = 0;
    
    switch(this.type) {
        case 'percentage':
            discount = (subtotal * this.value) / 100;
            break;
        case 'fixed':
            discount = this.value;
            break;
        case 'free_delivery':
            discount = 0; // Applied separately
            break;
    }
    
    if (this.maxDiscount && discount > this.maxDiscount) {
        discount = this.maxDiscount;
    }
    
    return discount;
};

module.exports = mongoose.model('Offer', offerSchema);
