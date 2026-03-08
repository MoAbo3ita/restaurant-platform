// ========================================
// GOURMET HAVEN - ORDER MODEL
// ========================================

const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    dish: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dish',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    price: {
        type: Number,
        required: true
    },
    options: {
        size: String,
        extras: [String]
    }
});

const orderSchema = new mongoose.Schema({
    orderNumber: {
        type: String,
        unique: true,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [orderItemSchema],
    
    // Pricing
    subtotal: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        default: 0
    },
    couponCode: {
        type: String,
        default: null
    },
    deliveryFee: {
        type: Number,
        default: 0
    },
    tax: {
        type: Number,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    
    // Delivery Information
    deliveryAddress: {
        type: {
            type: String,
            enum: ['Home', 'Work', 'Other'],
            required: true
        },
        street: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true
        },
        state: {
            type: String,
            required: true
        },
        zip: {
            type: String,
            required: true
        },
        phone: String
    },
    
    // Customer Information
    customerName: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    customerPhone: {
        type: String,
        required: true
    },
    
    // Payment Information
    paymentMethod: {
        type: String,
        enum: ['vodafone', 'instapay', 'cod', 'card'],
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentProof: {
        type: String,
        default: null
    },
    
    // Order Status
    status: {
        type: String,
        enum: ['received', 'confirmed', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled'],
        default: 'received'
    },
    statusHistory: [{
        status: {
            type: String,
            enum: ['received', 'confirmed', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled']
        },
        timestamp: {
            type: Date,
            default: Date.now
        },
        note: String
    }],
    
    // Delivery
    estimatedDeliveryTime: {
        type: Date,
        default: null
    },
    actualDeliveryTime: {
        type: Date,
        default: null
    },
    deliveryNotes: {
        type: String,
        default: ''
    },
    
    // Additional
    specialInstructions: {
        type: String,
        default: ''
    },
    isGift: {
        type: Boolean,
        default: false
    },
    giftMessage: {
        type: String,
        default: ''
    },
    
    // Tracking
    trackingNumber: {
        type: String,
        default: null
    },
    driverInfo: {
        name: String,
        phone: String,
        vehicle: String
    }
}, {
    timestamps: true
});

// Index for efficient queries
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ createdAt: -1 });

// Generate order number
orderSchema.pre('save', async function(next) {
    if (!this.orderNumber) {
        const date = new Date();
        const prefix = 'GH';
        const timestamp = date.getTime().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 5).toUpperCase();
        this.orderNumber = `${prefix}${timestamp}${random}`;
    }
    next();
});

// Add status to history when changed
orderSchema.pre('save', function(next) {
    if (this.isModified('status')) {
        this.statusHistory.push({
            status: this.status,
            timestamp: new Date()
        });
    }
    next();
});

// Method to calculate totals
orderSchema.methods.calculateTotals = function() {
    this.subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.tax = (this.subtotal - this.discount) * 0.08;
    this.total = this.subtotal - this.discount + this.deliveryFee + this.tax;
};

module.exports = mongoose.model('Order', orderSchema);
