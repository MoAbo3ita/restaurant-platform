// ========================================
// GOURMET HAVEN - DISH ROUTES
// ========================================

const express = require('express');
const router = express.Router();
const Dish = require('../models/Dish');
const { protect, adminOnly } = require('../middleware/auth');

// @route   GET /api/dishes
// @desc    Get all dishes with filtering
// @access  Public
router.get('/', async (req, res) => {
    try {
        const {
            category,
            search,
            minPrice,
            maxPrice,
            spicyLevel,
            isPopular,
            isNew,
            isVegetarian,
            sortBy = 'popular',
            page = 1,
            limit = 12
        } = req.query;

        // Build query
        const query = { isAvailable: true };

        if (category) {
            query.category = category;
        }

        if (search) {
            query.$text = { $search: search };
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        if (spicyLevel !== undefined) {
            query.spicyLevel = Number(spicyLevel);
        }

        if (isPopular === 'true') {
            query.isPopular = true;
        }

        if (isNew === 'true') {
            query.isNew = true;
        }

        if (isVegetarian === 'true') {
            query.tags = { $in: ['Vegetarian'] };
        }

        // Build sort
        let sort = {};
        switch (sortBy) {
            case 'price-low':
                sort = { price: 1 };
                break;
            case 'price-high':
                sort = { price: -1 };
                break;
            case 'rating':
                sort = { rating: -1 };
                break;
            case 'newest':
                sort = { createdAt: -1 };
                break;
            case 'popular':
            default:
                sort = { orderCount: -1 };
                break;
        }

        // Execute query
        const dishes = await Dish.find(query)
            .populate('category', 'name slug')
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Dish.countDocuments(query);

        res.json({
            success: true,
            count: dishes.length,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: Number(page),
            dishes
        });
    } catch (error) {
        console.error('Get dishes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/dishes/featured
// @desc    Get featured dishes
// @access  Public
router.get('/featured', async (req, res) => {
    try {
        const dishes = await Dish.find({ isAvailable: true })
            .populate('category', 'name slug')
            .sort({ orderCount: -1 })
            .limit(6);

        res.json({
            success: true,
            dishes
        });
    } catch (error) {
        console.error('Get featured dishes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/dishes/popular
// @desc    Get popular dishes
// @access  Public
router.get('/popular', async (req, res) => {
    try {
        const dishes = await Dish.find({ isAvailable: true, isPopular: true })
            .populate('category', 'name slug')
            .sort({ orderCount: -1 })
            .limit(8);

        res.json({
            success: true,
            dishes
        });
    } catch (error) {
        console.error('Get popular dishes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/dishes/new
// @desc    Get new dishes
// @access  Public
router.get('/new', async (req, res) => {
    try {
        const dishes = await Dish.find({ isAvailable: true, isNew: true })
            .populate('category', 'name slug')
            .sort({ createdAt: -1 })
            .limit(4);

        res.json({
            success: true,
            dishes
        });
    } catch (error) {
        console.error('Get new dishes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/dishes/:id
// @desc    Get single dish
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const dish = await Dish.findById(req.params.id)
            .populate('category', 'name slug');

        if (!dish) {
            return res.status(404).json({
                success: false,
                message: 'Dish not found'
            });
        }

        res.json({
            success: true,
            dish
        });
    } catch (error) {
        console.error('Get dish error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   POST /api/dishes
// @desc    Create new dish
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
    try {
        const dish = await Dish.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Dish created successfully',
            dish
        });
    } catch (error) {
        console.error('Create dish error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   PUT /api/dishes/:id
// @desc    Update dish
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
    try {
        const dish = await Dish.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!dish) {
            return res.status(404).json({
                success: false,
                message: 'Dish not found'
            });
        }

        res.json({
            success: true,
            message: 'Dish updated successfully',
            dish
        });
    } catch (error) {
        console.error('Update dish error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   DELETE /api/dishes/:id
// @desc    Delete dish
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
    try {
        const dish = await Dish.findByIdAndDelete(req.params.id);

        if (!dish) {
            return res.status(404).json({
                success: false,
                message: 'Dish not found'
            });
        }

        res.json({
            success: true,
            message: 'Dish deleted successfully'
        });
    } catch (error) {
        console.error('Delete dish error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

module.exports = router;
