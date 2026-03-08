// ========================================
// GOURMET HAVEN - CART PAGE
// Shopping cart page functionality
// ========================================

class CartPage {
    constructor() {
        this.init();
    }

    init() {
        this.renderCart();
        this.bindEvents();
        this.renderRecommendations();
    }

    // Render cart items
    renderCart() {
        const container = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const checkoutBtn = document.getElementById('checkoutBtn');

        if (!container) return;

        const cartItems = cart.getCartItems();

        if (cartItems.length === 0) {
            container.innerHTML = '';
            emptyCart?.classList.remove('d-none');
            if (checkoutBtn) checkoutBtn.classList.add('disabled');
            this.updateSummary();
            return;
        }

        emptyCart?.classList.add('d-none');
        if (checkoutBtn) checkoutBtn.classList.remove('disabled');

        container.innerHTML = cartItems.map((item, index) => this.renderCartItem(item, index)).join('');

        this.updateSummary();
    }

    // Render single cart item
    renderCartItem(item, index) {
        const dish = item.dish;
        const hasDiscount = dish.originalPrice && dish.originalPrice > dish.price;
        
        // Calculate item price with options
        let itemPrice = dish.price;
        if (item.options?.size) {
            const sizePrices = { small: -2, medium: 0, large: 3 };
            itemPrice += sizePrices[item.options.size] || 0;
        }
        if (item.options?.extras) {
            itemPrice += item.options.extras.length * 1.5;
        }

        const totalPrice = itemPrice * item.quantity;

        return `
            <div class="cart-item" data-index="${index}">
                <div class="row align-items-center">
                    <div class="col-md-2 col-4">
                        <div class="cart-item-image">
                            <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        </div>
                    </div>
                    <div class="col-md-4 col-8">
                        <div class="cart-item-info">
                            <h4><a href="dish.html?id=${dish.id}">${dish.name}</a></h4>
                            <span class="category">${getCategoryById(dish.category)?.name || dish.category}</span>
                            ${item.options?.size ? `<span class="option">Size: ${item.options.size.charAt(0).toUpperCase() + item.options.size.slice(1)}</span>` : ''}
                            ${item.options?.extras?.length ? `<span class="option">Extras: ${item.options.extras.join(', ')}</span>` : ''}
                            <div class="unit-price d-md-none">
                                ${formatPrice(itemPrice)}
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 d-none d-md-block">
                        <div class="unit-price">${formatPrice(itemPrice)}</div>
                    </div>
                    <div class="col-md-2 col-6">
                        <div class="quantity-selector">
                            <button class="qty-minus" onclick="cartPage.updateQuantity(${index}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="qty-input" value="${item.quantity}" min="1" max="99" 
                                   onchange="cartPage.setQuantity(${index}, this.value)">
                            <button class="qty-plus" onclick="cartPage.updateQuantity(${index}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <div class="col-md-2 col-6">
                        <div class="cart-item-total">
                            <span class="total-price">${formatPrice(totalPrice)}</span>
                            <button class="btn-remove" onclick="cartPage.removeItem(${index})" title="Remove">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Update quantity
    updateQuantity(index, change) {
        const item = cart.items[index];
        if (item) {
            const newQuantity = item.quantity + change;
            if (newQuantity >= 1) {
                cart.updateQuantity(index, newQuantity);
                this.renderCart();
            }
        }
    }

    // Set quantity directly
    setQuantity(index, value) {
        const quantity = parseInt(value);
        if (quantity >= 1) {
            cart.updateQuantity(index, quantity);
            this.renderCart();
        }
    }

    // Remove item
    removeItem(index) {
        if (confirm('Are you sure you want to remove this item?')) {
            cart.removeItem(index);
            this.renderCart();
        }
    }

    // Update order summary
    updateSummary() {
        const subtotal = cart.getSubtotal();
        const discount = cart.getDiscount();
        const deliveryFee = cart.getDeliveryFee();
        const tax = cart.getTax();
        const total = cart.getTotal();

        document.getElementById('subtotal').textContent = formatPrice(subtotal);
        document.getElementById('deliveryFee').textContent = deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee);
        document.getElementById('tax').textContent = formatPrice(tax);
        document.getElementById('total').textContent = formatPrice(total);

        // Show/hide discount row
        const discountRow = document.getElementById('discountRow');
        if (discount > 0) {
            discountRow?.classList.remove('d-none');
            document.getElementById('discount').textContent = `-${formatPrice(discount)}`;
        } else {
            discountRow?.classList.add('d-none');
        }
    }

    // Bind events
    bindEvents() {
        // Apply coupon
        const applyCouponBtn = document.getElementById('applyCoupon');
        const couponCodeInput = document.getElementById('couponCode');
        
        if (applyCouponBtn && couponCodeInput) {
            applyCouponBtn.addEventListener('click', () => {
                const code = couponCodeInput.value.trim();
                if (!code) {
                    showToast('Please enter a coupon code', 'warning');
                    return;
                }

                const result = cart.applyCoupon(code);
                
                if (result.success) {
                    document.getElementById('couponSuccess').textContent = result.message;
                    document.getElementById('couponSuccess')?.classList.remove('d-none');
                    document.getElementById('couponError')?.classList.add('d-none');
                    showToast(result.message, 'success');
                    this.updateSummary();
                } else {
                    document.getElementById('couponError').textContent = result.message;
                    document.getElementById('couponError')?.classList.remove('d-none');
                    document.getElementById('couponSuccess')?.classList.add('d-none');
                    showToast(result.message, 'error');
                }
            });

            couponCodeInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    applyCouponBtn.click();
                }
            });
        }
    }

    // Render recommendations
    renderRecommendations() {
        const container = document.getElementById('recommendations');
        if (!container) return;

        // Get popular dishes that aren't in cart
        const cartDishIds = cart.items.map(item => item.dishId);
        const recommendations = dishes
            .filter(d => d.isPopular && !cartDishIds.includes(d.id))
            .slice(0, 4);

        container.innerHTML = recommendations.map(dish => `
            <div class="col-md-3 col-6" data-aos="fade-up">
                <div class="dish-card">
                    <div class="dish-image">
                        <a href="dish.html?id=${dish.id}">
                            <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        </a>
                    </div>
                    <div class="dish-content">
                        <h5 class="dish-title"><a href="dish.html?id=${dish.id}">${dish.name}</a></h5>
                        <div class="dish-footer">
                            <span class="current-price">${formatPrice(dish.price)}</span>
                            <button class="btn-add-cart" onclick="quickAddToCart(${dish.id})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Initialize cart page
let cartPage;
document.addEventListener('DOMContentLoaded', function() {
    cartPage = new CartPage();
});
