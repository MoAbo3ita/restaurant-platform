// ========================================
// GOURMET HAVEN - DATA MODULE
// Mock data for restaurant platform
// ========================================

// Categories Data
const categories = [
    {
        id: 'main-meals',
        name: 'Main Meals',
        icon: 'fa-drumstick-bite',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop',
        itemCount: 45,
        description: 'Hearty and delicious main courses'
    },
    {
        id: 'appetizers',
        name: 'Appetizers',
        icon: 'fa-bread-slice',
        image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=280&fit=crop',
        itemCount: 28,
        description: 'Start your meal right'
    },
    {
        id: 'salads',
        name: 'Salads',
        icon: 'fa-leaf',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=280&fit=crop',
        itemCount: 18,
        description: 'Fresh and healthy options'
    },
    {
        id: 'pasta',
        name: 'Pasta',
        icon: 'fa-utensils',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=280&fit=crop',
        itemCount: 22,
        description: 'Italian classics'
    },
    {
        id: 'desserts',
        name: 'Desserts',
        icon: 'fa-ice-cream',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=280&fit=crop',
        itemCount: 32,
        description: 'Sweet indulgences'
    },
    {
        id: 'drinks',
        name: 'Drinks',
        icon: 'fa-glass-martini',
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=280&fit=crop',
        itemCount: 25,
        description: 'Refreshing beverages'
    },
    {
        id: 'kids-meals',
        name: 'Kids Meals',
        icon: 'fa-child',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop',
        itemCount: 15,
        description: 'Fun meals for little ones'
    },
    {
        id: 'seafood',
        name: 'Seafood',
        icon: 'fa-fish',
        image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=280&fit=crop',
        itemCount: 20,
        description: 'Fresh from the ocean'
    }
];

// Dishes Data
const dishes = [
    // Main Meals
    {
        id: 1,
        name: 'Classic Beef Burger',
        category: 'main-meals',
        price: 18.99,
        originalPrice: 22.99,
        rating: 4.8,
        reviewCount: 324,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        description: 'Juicy beef patty with fresh lettuce, tomatoes, onions, and our special sauce on a brioche bun.',
        ingredients: ['Beef Patty', 'Brioche Bun', 'Lettuce', 'Tomato', 'Onion', 'Special Sauce'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '20-25 min',
        calories: 650,
        tags: ['Bestseller', 'Chef\'s Choice']
    },
    {
        id: 2,
        name: 'Grilled Ribeye Steak',
        category: 'main-meals',
        price: 42.99,
        originalPrice: null,
        rating: 4.9,
        reviewCount: 256,
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
        description: 'Premium 12oz ribeye steak grilled to perfection, served with garlic mashed potatoes and seasonal vegetables.',
        ingredients: ['Ribeye Steak', 'Garlic Mashed Potatoes', 'Seasonal Vegetables', 'Herb Butter'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '30-35 min',
        calories: 850,
        tags: ['Premium', 'Signature']
    },
    {
        id: 3,
        name: 'Chicken Alfredo Pasta',
        category: 'pasta',
        price: 24.99,
        originalPrice: 28.99,
        rating: 4.7,
        reviewCount: 189,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
        description: 'Creamy alfredo sauce with grilled chicken breast over fettuccine pasta, topped with parmesan.',
        ingredients: ['Fettuccine', 'Grilled Chicken', 'Alfredo Sauce', 'Parmesan', 'Parsley'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '25-30 min',
        calories: 720,
        tags: ['Creamy', 'Comfort Food']
    },
    {
        id: 4,
        name: 'Margherita Pizza',
        category: 'main-meals',
        price: 16.99,
        originalPrice: null,
        rating: 4.6,
        reviewCount: 412,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
        description: 'Classic Italian pizza with fresh mozzarella, tomatoes, and basil on our hand-tossed crust.',
        ingredients: ['Pizza Dough', 'Mozzarella', 'Tomato Sauce', 'Fresh Basil', 'Olive Oil'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '25-30 min',
        calories: 580,
        tags: ['Vegetarian', 'Classic']
    },
    {
        id: 5,
        name: 'Spicy Chicken Wings',
        category: 'appetizers',
        price: 14.99,
        originalPrice: 18.99,
        rating: 4.7,
        reviewCount: 298,
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop',
        description: 'Crispy chicken wings tossed in our signature spicy buffalo sauce, served with celery and ranch.',
        ingredients: ['Chicken Wings', 'Buffalo Sauce', 'Celery', 'Ranch Dressing'],
        spicyLevel: 3,
        isPopular: true,
        isNew: false,
        prepTime: '20-25 min',
        calories: 480,
        tags: ['Spicy', 'Shareable']
    },
    {
        id: 6,
        name: 'Caesar Salad',
        category: 'salads',
        price: 12.99,
        originalPrice: null,
        rating: 4.5,
        reviewCount: 167,
        image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop',
        description: 'Crisp romaine lettuce with parmesan cheese, croutons, and our house-made Caesar dressing.',
        ingredients: ['Romaine Lettuce', 'Parmesan', 'Croutons', 'Caesar Dressing'],
        spicyLevel: 0,
        isPopular: false,
        isNew: false,
        prepTime: '10-15 min',
        calories: 320,
        tags: ['Healthy', 'Light']
    },
    {
        id: 7,
        name: 'Chocolate Lava Cake',
        category: 'desserts',
        price: 10.99,
        originalPrice: 13.99,
        rating: 4.9,
        reviewCount: 445,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
        ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Sugar', 'Vanilla Ice Cream'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '15-20 min',
        calories: 450,
        tags: ['Sweet', 'Indulgent']
    },
    {
        id: 8,
        name: 'Fresh Berry Smoothie',
        category: 'drinks',
        price: 7.99,
        originalPrice: null,
        rating: 4.6,
        reviewCount: 132,
        image: 'https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=400&h=300&fit=crop',
        description: 'Refreshing blend of strawberries, blueberries, raspberries, and Greek yogurt.',
        ingredients: ['Strawberries', 'Blueberries', 'Raspberries', 'Greek Yogurt', 'Honey'],
        spicyLevel: 0,
        isPopular: false,
        isNew: true,
        prepTime: '5-10 min',
        calories: 180,
        tags: ['Healthy', 'Refreshing']
    },
    {
        id: 9,
        name: 'Kids Mini Burger',
        category: 'kids-meals',
        price: 9.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 89,
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop',
        description: 'Mini beef burger with cheese, served with fries and a small juice.',
        ingredients: ['Mini Beef Patty', 'Cheese', 'Bun', 'Fries', 'Juice'],
        spicyLevel: 0,
        isPopular: false,
        isNew: false,
        prepTime: '15-20 min',
        calories: 450,
        tags: ['Kids Favorite', 'Fun']
    },
    {
        id: 10,
        name: 'Grilled Salmon Fillet',
        category: 'seafood',
        price: 32.99,
        originalPrice: 38.99,
        rating: 4.8,
        reviewCount: 201,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
        description: 'Fresh Atlantic salmon grilled with lemon herb butter, served with quinoa and asparagus.',
        ingredients: ['Salmon Fillet', 'Lemon', 'Herb Butter', 'Quinoa', 'Asparagus'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '25-30 min',
        calories: 520,
        tags: ['Healthy', 'Omega-3']
    },
    {
        id: 11,
        name: 'Truffle Mushroom Pizza',
        category: 'main-meals',
        price: 26.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        description: 'Gourmet pizza with truffle oil, wild mushrooms, mozzarella, and fresh thyme.',
        ingredients: ['Pizza Dough', 'Wild Mushrooms', 'Truffle Oil', 'Mozzarella', 'Thyme'],
        spicyLevel: 0,
        isPopular: false,
        isNew: true,
        prepTime: '25-30 min',
        calories: 620,
        tags: ['Gourmet', 'Vegetarian']
    },
    {
        id: 12,
        name: 'BBQ Ribs',
        category: 'main-meals',
        price: 28.99,
        originalPrice: 34.99,
        rating: 4.8,
        reviewCount: 234,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
        description: 'Slow-cooked pork ribs smothered in our signature BBQ sauce, served with coleslaw and fries.',
        ingredients: ['Pork Ribs', 'BBQ Sauce', 'Coleslaw', 'Fries'],
        spicyLevel: 1,
        isPopular: true,
        isNew: false,
        prepTime: '35-40 min',
        calories: 780,
        tags: ['BBQ', 'Shareable']
    },
    {
        id: 13,
        name: 'Mango Tango Salad',
        category: 'salads',
        price: 14.99,
        originalPrice: null,
        rating: 4.5,
        reviewCount: 98,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
        description: 'Fresh mixed greens with mango, avocado, cherry tomatoes, and citrus vinaigrette.',
        ingredients: ['Mixed Greens', 'Mango', 'Avocado', 'Cherry Tomatoes', 'Citrus Vinaigrette'],
        spicyLevel: 0,
        isPopular: false,
        isNew: true,
        prepTime: '10-15 min',
        calories: 280,
        tags: ['Fresh', 'Vegan']
    },
    {
        id: 14,
        name: 'Tiramisu',
        category: 'desserts',
        price: 11.99,
        originalPrice: null,
        rating: 4.8,
        reviewCount: 312,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
        description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
        ingredients: ['Ladyfingers', 'Mascarpone', 'Coffee', 'Cocoa Powder', 'Eggs'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '15-20 min',
        calories: 380,
        tags: ['Italian', 'Classic']
    },
    {
        id: 15,
        name: 'Iced Caramel Latte',
        category: 'drinks',
        price: 6.99,
        originalPrice: 8.99,
        rating: 4.6,
        reviewCount: 178,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
        description: 'Espresso with caramel syrup, milk, and ice, topped with whipped cream.',
        ingredients: ['Espresso', 'Caramel Syrup', 'Milk', 'Whipped Cream', 'Ice'],
        spicyLevel: 0,
        isPopular: true,
        isNew: false,
        prepTime: '5-10 min',
        calories: 240,
        tags: ['Caffeine', 'Sweet']
    },
    {
        id: 16,
        name: 'Shrimp Scampi',
        category: 'seafood',
        price: 29.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 145,
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
        description: 'Succulent shrimp sautéed in garlic butter and white wine, served over linguine.',
        ingredients: ['Shrimp', 'Linguine', 'Garlic', 'Butter', 'White Wine', 'Parsley'],
        spicyLevel: 1,
        isPopular: false,
        isNew: true,
        prepTime: '20-25 min',
        calories: 480,
        tags: ['Garlic', 'Italian']
    },
    {
        id: 17,
        name: 'Loaded Nachos',
        category: 'appetizers',
        price: 13.99,
        originalPrice: 16.99,
        rating: 4.6,
        reviewCount: 267,
        image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop',
        description: 'Tortilla chips topped with cheese, jalapeños, sour cream, guacamole, and pico de gallo.',
        ingredients: ['Tortilla Chips', 'Cheese', 'Jalapeños', 'Sour Cream', 'Guacamole', 'Pico de Gallo'],
        spicyLevel: 2,
        isPopular: true,
        isNew: false,
        prepTime: '15-20 min',
        calories: 650,
        tags: ['Shareable', 'Spicy']
    },
    {
        id: 18,
        name: 'Chicken Nuggets',
        category: 'kids-meals',
        price: 8.99,
        originalPrice: null,
        rating: 4.5,
        reviewCount: 123,
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop',
        description: 'Crispy chicken nuggets served with fries and ketchup.',
        ingredients: ['Chicken Nuggets', 'Fries', 'Ketchup'],
        spicyLevel: 0,
        isPopular: false,
        isNew: false,
        prepTime: '15-20 min',
        calories: 380,
        tags: ['Kids Favorite', 'Classic']
    },
    {
        id: 19,
        name: 'Pepperoni Pizza',
        category: 'main-meals',
        price: 19.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 389,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
        description: 'Classic pizza topped with pepperoni slices and mozzarella cheese.',
        ingredients: ['Pizza Dough', 'Pepperoni', 'Mozzarella', 'Tomato Sauce'],
        spicyLevel: 1,
        isPopular: true,
        isNew: false,
        prepTime: '25-30 min',
        calories: 720,
        tags: ['Classic', 'Meat Lover']
    },
    {
        id: 20,
        name: 'Greek Salad',
        category: 'salads',
        price: 13.99,
        originalPrice: null,
        rating: 4.6,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop',
        description: 'Traditional Greek salad with cucumbers, tomatoes, olives, feta, and olive oil.',
        ingredients: ['Cucumbers', 'Tomatoes', 'Red Onion', 'Kalamata Olives', 'Feta Cheese', 'Olive Oil'],
        spicyLevel: 0,
        isPopular: false,
        isNew: false,
        prepTime: '10-15 min',
        calories: 290,
        tags: ['Healthy', 'Mediterranean']
    }
];

// Special Offers Data
const specialOffers = [
    {
        id: 1,
        title: '20% Off First Order',
        description: 'New customers get 20% off their first order. Use code at checkout.',
        code: 'WELCOME20',
        discount: 20,
        minOrder: 25,
        expiryDate: '2024-12-31'
    },
    {
        id: 2,
        title: 'Free Delivery Weekend',
        description: 'Enjoy free delivery on all orders this weekend only!',
        code: 'FREEDEL',
        discount: 0,
        freeDelivery: true,
        expiryDate: '2024-12-15'
    },
    {
        id: 3,
        title: 'Family Feast Deal',
        description: 'Get 15% off when you order 4 or more main courses.',
        code: 'FAMILY15',
        discount: 15,
        minItems: 4,
        category: 'main-meals',
        expiryDate: '2024-12-31'
    },
    {
        id: 4,
        title: 'Dessert Lovers',
        description: 'Buy any 2 desserts and get the 3rd one free!',
        code: 'SWEET3',
        discount: 0,
        buy2get1: true,
        category: 'desserts',
        expiryDate: '2024-12-20'
    }
];

// Testimonials Data
const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        rating: 5,
        text: 'The food here is absolutely incredible! The ribeye steak was cooked to perfection and the service was outstanding. Will definitely be ordering again!',
        date: '2024-11-15'
    },
    {
        id: 2,
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        rating: 5,
        text: 'Best burger I\'ve ever had! The delivery was fast and the food arrived hot and fresh. Highly recommend Gourmet Haven to everyone.',
        date: '2024-11-12'
    },
    {
        id: 3,
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        rating: 5,
        text: 'The chocolate lava cake is to die for! I order from here at least once a week. The quality is consistently amazing.',
        date: '2024-11-10'
    },
    {
        id: 4,
        name: 'David Thompson',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        rating: 4,
        text: 'Great variety of dishes and the app makes ordering so easy. The loyalty rewards are a nice bonus too!',
        date: '2024-11-08'
    },
    {
        id: 5,
        name: 'Lisa Park',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
        rating: 5,
        text: 'As a vegetarian, I appreciate the variety of meat-free options. The truffle mushroom pizza is my absolute favorite!',
        date: '2024-11-05'
    }
];

// User Data (Mock)
let currentUser = null;

const mockUsers = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '+1 555-0101',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=150&h=150&fit=crop',
        addresses: [
            {
                id: 1,
                type: 'Home',
                street: '123 Main Street',
                city: 'New York',
                state: 'NY',
                zip: '10001',
                isDefault: true
            }
        ],
        wishlist: [1, 3, 7],
        orders: []
    }
];

// Order Status Types
const orderStatuses = {
    RECEIVED: { label: 'Order Received', icon: 'fa-clipboard-check', color: '#17a2b8' },
    PREPARING: { label: 'Preparing', icon: 'fa-fire', color: '#ffc107' },
    ON_THE_WAY: { label: 'On The Way', icon: 'fa-motorcycle', color: '#fd7e14' },
    DELIVERED: { label: 'Delivered', icon: 'fa-check-circle', color: '#28a745' },
    CANCELLED: { label: 'Cancelled', icon: 'fa-times-circle', color: '#dc3545' }
};

// Payment Methods
const paymentMethods = [
    { id: 'vodafone', name: 'Vodafone Cash', icon: 'fa-mobile-alt' },
    { id: 'instapay', name: 'InstaPay', icon: 'fa-credit-card' },
    { id: 'cod', name: 'Cash on Delivery', icon: 'fa-money-bill-wave' }
];

// Helper Functions
function getDishById(id) {
    return dishes.find(dish => dish.id === id);
}

function getDishesByCategory(categoryId) {
    return dishes.filter(dish => dish.category === categoryId);
}

function getPopularDishes(limit = 8) {
    return dishes.filter(dish => dish.isPopular).slice(0, limit);
}

function getNewDishes(limit = 4) {
    return dishes.filter(dish => dish.isNew).slice(0, limit);
}

function getFeaturedDishes(limit = 6) {
    return dishes.slice(0, limit);
}

function getCategoryById(id) {
    return categories.find(cat => cat.id === id);
}

function searchDishes(query) {
    const lowerQuery = query.toLowerCase();
    return dishes.filter(dish => 
        dish.name.toLowerCase().includes(lowerQuery) ||
        dish.description.toLowerCase().includes(lowerQuery) ||
        dish.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery))
    );
}

function filterDishes(filters) {
    let result = [...dishes];
    
    if (filters.category) {
        result = result.filter(dish => dish.category === filters.category);
    }
    
    if (filters.minPrice !== undefined) {
        result = result.filter(dish => dish.price >= filters.minPrice);
    }
    
    if (filters.maxPrice !== undefined) {
        result = result.filter(dish => dish.price <= filters.maxPrice);
    }
    
    if (filters.spicyLevel !== undefined) {
        result = result.filter(dish => dish.spicyLevel === filters.spicyLevel);
    }
    
    if (filters.isVegetarian) {
        result = result.filter(dish => dish.tags.includes('Vegetarian'));
    }
    
    if (filters.sortBy) {
        switch(filters.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'popular':
                result.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
        }
    }
    
    return result;
}

// Format currency
function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        html += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star"></i>';
    }
    
    return html;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        categories,
        dishes,
        specialOffers,
        testimonials,
        orderStatuses,
        paymentMethods,
        getDishById,
        getDishesByCategory,
        getPopularDishes,
        getNewDishes,
        getFeaturedDishes,
        getCategoryById,
        searchDishes,
        filterDishes,
        formatPrice,
        generateStars
    };
}
