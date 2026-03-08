// ========================================
// GOURMET HAVEN - CART MODULE
// Shopping cart functionality
// ========================================

class Cart {
    constructor() {
        this.items = this.loadCart();
        this.wishlist = this.loadWishlist();
        this.coupon = null;
        this.updateCartUI();
        this.updateWishlistUI();
    }

    // Load cart from localStorage
    loadCart() {
        const saved = localStorage.getItem('gourmet_cart');
        return saved ? JSON.parse(saved) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('gourmet_cart', JSON.stringify(this.items));
        this.updateCartUI();
    }

    // Load wishlist from localStorage
    loadWishlist() {
        const saved = localStorage.getItem('gourmet_wishlist');
        return saved ? JSON.parse(saved) : [];
    }

    // Save wishlist to localStorage
    saveWishlist() {
        localStorage.setItem('gourmet_wishlist', JSON.stringify(this.wishlist));
        this.updateWishlistUI();
    }

    // Add item to cart
    addItem(dishId, quantity = 1, options = {}) {
        const dish = getDishById(dishId);
        if (!dish) return false;

        const existingItem = this.items.find(item => 
            item.dishId === dishId && 
            JSON.stringify(item.options) === JSON.stringify(options)
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                dishId,
                quantity,
                options,
                addedAt: new Date().toISOString()
            });
        }

        this.saveCart();
        showToast(`${dish.name} added to cart!`);
        return true;
    }

    // Remove item from cart
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            const item = this.items[index];
            const dish = getDishById(item.dishId);
            this.items.splice(index, 1);
            this.saveCart();
            showToast(`${dish ? dish.name : 'Item'} removed from cart`);
            return true;
        }
        return false;
    }

    // Update item quantity
    updateQuantity(index, quantity) {
        if (index >= 0 && index < this.items.length) {
            if (quantity <= 0) {
                this.removeItem(index);
            } else {
                this.items[index].quantity = quantity;
                this.saveCart();
            }
            return true;
        }
        return false;
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.coupon = null;
        this.saveCart();
    }

    // Get cart total
    getSubtotal() {
        return this.items.reduce((total, item) => {
            const dish = getDishById(item.dishId);
            if (dish) {
                let itemPrice = dish.price;
                // Add option prices if any
                if (item.options.size) {
                    const sizePrices = { small: -2, medium: 0, large: 3 };
                    itemPrice += sizePrices[item.options.size] || 0;
                }
                if (item.options.extras) {
                    itemPrice += item.options.extras.length * 1.5;
                }
                return total + (itemPrice * item.quantity);
            }
            return total;
        }, 0);
    }

    // Get discount amount
    getDiscount() {
        if (!this.coupon) return 0;
        
        const subtotal = this.getSubtotal();
        
        if (this.coupon.minOrder && subtotal < this.coupon.minOrder) {
            return 0;
        }
        
        if (this.coupon.discount) {
            return (subtotal * this.coupon.discount) / 100;
        }
        
        return 0;
    }

    // Get delivery fee
    getDeliveryFee() {
        if (this.coupon && this.coupon.freeDelivery) return 0;
        const subtotal = this.getSubtotal();
        return subtotal >= 30 ? 0 : 4.99;
    }

    // Get tax
    getTax() {
        return (this.getSubtotal() - this.getDiscount()) * 0.08;
    }

    // Get final total
    getTotal() {
        return this.getSubtotal() - this.getDiscount() + this.getDeliveryFee() + this.getTax();
    }

    // Get item count
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Apply coupon
    applyCoupon(code) {
        const coupon = specialOffers.find(o => o.code.toLowerCase() === code.toLowerCase());
        if (coupon) {
            this.coupon = coupon;
            return { success: true, message: `Coupon applied! ${coupon.title}` };
        }
        return { success: false, message: 'Invalid coupon code' };
    }

    // Remove coupon
    removeCoupon() {
        this.coupon = null;
    }

    // Toggle wishlist
    toggleWishlist(dishId) {
        const index = this.wishlist.indexOf(dishId);
        const dish = getDishById(dishId);
        
        if (index > -1) {
            this.wishlist.splice(index, 1);
            this.saveWishlist();
            showToast(`${dish ? dish.name : 'Item'} removed from wishlist`);
            return false;
        } else {
            this.wishlist.push(dishId);
            this.saveWishlist();
            showToast(`${dish ? dish.name : 'Item'} added to wishlist`);
            return true;
        }
    }

    // Check if in wishlist
    isInWishlist(dishId) {
        return this.wishlist.includes(dishId);
    }

    // Update cart UI
    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const count = this.getItemCount();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'block' : 'none';
        }
    }

    // Update wishlist UI
    updateWishlistUI() {
        const wishlistCount = document.getElementById('wishlistCount');
        if (wishlistCount) {
            const count = this.wishlist.length;
            wishlistCount.textContent = count;
            wishlistCount.style.display = count > 0 ? 'block' : 'none';
        }
    }

    // Get cart items with full dish details
    getCartItems() {
        return this.items.map(item => ({
            ...item,
            dish: getDishById(item.dishId)
        })).filter(item => item.dish);
    }

    // Get wishlist items with full dish details
    getWishlistItems() {
        return this.wishlist.map(id => getDishById(id)).filter(dish => dish);
    }
}

// Initialize cart
const cart = new Cart();

// Toast notification function
function showToast(message, type = 'info') {
    const toast = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.remove('bg-success', 'bg-danger', 'bg-warning');
        
        if (type === 'success') toast.classList.add('bg-success', 'text-white');
        else if (type === 'error') toast.classList.add('bg-danger', 'text-white');
        else if (type === 'warning') toast.classList.add('bg-warning');
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
    }
}

// Quick add to cart function
function quickAddToCart(dishId) {
    cart.addItem(dishId);
}

// Toggle wishlist function
function toggleWishlist(dishId) {
    const isAdded = cart.toggleWishlist(dishId);
    
    // Update heart icon if exists
    const wishlistBtn = document.querySelector(`[data-wishlist="${dishId}"]`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active', isAdded);
        const icon = wishlistBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('far', !isAdded);
            icon.classList.toggle('fas', isAdded);
        }
    }
}

// Render dish card HTML
function renderDishCard(dish, showOptions = true) {
    const isInWishlist = cart.isInWishlist(dish.id);
    const hasDiscount = dish.originalPrice && dish.originalPrice > dish.price;
    
    return `
        <div class="col-lg-4 col-md-6" data-aos="fade-up">
            <div class="dish-card">
                <div class="dish-image">
                    <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                    <div class="dish-badges">
                        ${dish.isNew ? '<span class="dish-badge badge-new">New</span>' : ''}
                        ${dish.isPopular ? '<span class="dish-badge badge-popular">Popular</span>' : ''}
                        ${dish.spicyLevel > 0 ? '<span class="dish-badge badge-spicy"><i class="fas fa-pepper-hot"></i> Spicy</span>' : ''}
                    </div>
                    <button class="dish-wishlist ${isInWishlist ? 'active' : ''}" 
                            data-wishlist="${dish.id}" 
                            onclick="toggleWishlist(${dish.id})">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="dish-content">
                    <span class="dish-category">${getCategoryById(dish.category)?.name || dish.category}</span>
                    <h3 class="dish-title">${dish.name}</h3>
                    <div class="dish-rating">
                        <span class="stars">${generateStars(dish.rating)}</span>
                        <span class="rating-count">(${dish.reviewCount})</span>
                    </div>
                    <p class="dish-description">${dish.description}</p>
                    <div class="dish-footer">
                        <div class="dish-price">
                            <span class="current-price">${formatPrice(dish.price)}</span>
                            ${hasDiscount ? `<span class="original-price">${formatPrice(dish.originalPrice)}</span>` : ''}
                        </div>
                        <button class="btn-add-cart" onclick="quickAddToCart(${dish.id})" title="Add to Cart">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render category card HTML
function renderCategoryCard(category) {
    return `
        <div class="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up">
            <a href="pages/category.html?cat=${category.id}" class="category-card">
                <img src="${category.image}" alt="${category.name}" loading="lazy">
                <div class="category-overlay">
                    <h3>${category.name}</h3>
                    <span>${category.itemCount} items</span>
                </div>
            </a>
        </div>
    `;
}

// Render offer card HTML
function renderOfferCard(offer) {
    return `
        <div class="col-lg-3 col-md-6" data-aos="fade-up">
            <div class="offer-card">
                <span class="offer-badge">Limited Time</span>
                <h3>${offer.title}</h3>
                <p>${offer.description}</p>
                <div class="offer-code">
                    <span>${offer.code}</span>
                    <button onclick="copyCouponCode('${offer.code}')">
                        <i class="far fa-copy"></i>
                    </button>
                </div>
                <a href="pages/menu.html" class="btn btn-primary w-100">Order Now</a>
            </div>
        </div>
    `;
}

// Render testimonial card HTML
function renderTestimonialCard(testimonial) {
    return `
        <div class="swiper-slide">
            <div class="testimonial-card">
                <div class="testimonial-avatar">
                    <img src="${testimonial.avatar}" alt="${testimonial.name}">
                </div>
                <div class="testimonial-rating">
                    ${generateStars(testimonial.rating)}
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <h4>${testimonial.name}</h4>
                    <span>Verified Customer</span>
                </div>
            </div>
        </div>
    `;
}

// Copy coupon code
function copyCouponCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showToast('Coupon code copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy code', 'error');
    });
}

// Initialize page content
document.addEventListener('DOMContentLoaded', function() {
    // Load featured dishes
    const featuredContainer = document.getElementById('featuredDishes');
    if (featuredContainer) {
        const featured = getFeaturedDishes(6);
        featuredContainer.innerHTML = featured.map(dish => renderDishCard(dish)).join('');
    }

    // Load popular dishes
    const popularContainer = document.getElementById('popularDishes');
    if (popularContainer) {
        const popular = getPopularDishes(8);
        popularContainer.innerHTML = popular.map(dish => `
            <div class="swiper-slide">
                <div class="dish-card h-100">
                    <div class="dish-image">
                        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        <button class="dish-wishlist ${cart.isInWishlist(dish.id) ? 'active' : ''}" 
                                data-wishlist="${dish.id}" 
                                onclick="toggleWishlist(${dish.id})">
                            <i class="${cart.isInWishlist(dish.id) ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                    <div class="dish-content">
                        <h3 class="dish-title">${dish.name}</h3>
                        <div class="dish-rating">
                            <span class="stars">${generateStars(dish.rating)}</span>
                            <span class="rating-count">(${dish.reviewCount})</span>
                        </div>
                        <div class="dish-footer">
                            <div class="dish-price">
                                <span class="current-price">${formatPrice(dish.price)}</span>
                            </div>
                            <button class="btn-add-cart" onclick="quickAddToCart(${dish.id})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Initialize Swiper
        new Swiper('.popularSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
            }
        });
    }

    // Load new arrivals
    const newArrivalsContainer = document.getElementById('newArrivals');
    if (newArrivalsContainer) {
        const newDishes = getNewDishes(3);
        newArrivalsContainer.innerHTML = newDishes.map(dish => `
            <div class="new-dish-item" data-aos="fade-right">
                <img src="${dish.image}" alt="${dish.name}">
                <div class="new-dish-info">
                    <h4>${dish.name}</h4>
                    <p>${dish.description.substring(0, 60)}...</p>
                    <div class="new-dish-meta">
                        <span class="new-dish-price">${formatPrice(dish.price)}</span>
                        <span class="new-dish-rating">
                            <i class="fas fa-star"></i> ${dish.rating}
                        </span>
                    </div>
                </div>
                <button class="btn-add-cart" onclick="quickAddToCart(${dish.id})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        `).join('');
    }

    // Load special offers
    const offersContainer = document.getElementById('specialOffers');
    if (offersContainer) {
        offersContainer.innerHTML = specialOffers.map(offer => renderOfferCard(offer)).join('');
    }

    // Load testimonials
    const testimonialsContainer = document.getElementById('testimonials');
    if (testimonialsContainer) {
        testimonialsContainer.innerHTML = testimonials.map(t => renderTestimonialCard(t)).join('');

        // Initialize Testimonial Swiper
        new Swiper('.testimonialSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                576: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
            }
        });
    }

    // Load categories
    const categoriesContainer = document.getElementById('categories');
    if (categoriesContainer) {
        categoriesContainer.innerHTML = categories.map(cat => renderCategoryCard(cat)).join('');
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showToast('Thank you for subscribing!', 'success');
            this.reset();
        });
    }
});
