// ========================================
// GOURMET HAVEN - MENU PAGE
// Menu filtering, sorting, and display functionality
// ========================================

class MenuPage {
    constructor() {
        this.allDishes = [...dishes];
        this.filteredDishes = [...dishes];
        this.currentPage = 1;
        this.itemsPerPage = 9;
        this.filters = {
            categories: [],
            maxPrice: 100,
            spicyLevels: [0],
            dietary: [],
            search: ''
        };
        this.sortBy = 'popular';
        this.viewMode = 'grid';
        
        this.init();
    }

    init() {
        this.loadCategoryFilters();
        this.bindEvents();
        this.parseUrlParams();
        this.applyFilters();
    }

    // Load category filters
    loadCategoryFilters() {
        const container = document.getElementById('categoryFilters');
        if (container) {
            container.innerHTML = categories.map(cat => `
                <label class="filter-option">
                    <input type="checkbox" name="category" value="${cat.id}">
                    <span class="checkmark"></span>
                    <span>${cat.name}</span>
                    <span class="count">(${cat.itemCount})</span>
                </label>
            `).join('');
        }
    }

    // Bind event listeners
    bindEvents() {
        // Search input
        const searchInput = document.getElementById('menuSearch');
        if (searchInput) {
            searchInput.addEventListener('input', utils.debounce(() => {
                this.filters.search = searchInput.value.trim().toLowerCase();
                this.currentPage = 1;
                this.applyFilters();
            }, 300));
        }

        // Category filters
        document.querySelectorAll('input[name="category"]').forEach(cb => {
            cb.addEventListener('change', () => {
                this.filters.categories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
                    .map(el => el.value);
                this.currentPage = 1;
                this.applyFilters();
            });
        });

        // Price range
        const priceRange = document.getElementById('priceRange');
        const priceValue = document.getElementById('priceValue');
        if (priceRange && priceValue) {
            priceRange.addEventListener('input', () => {
                this.filters.maxPrice = parseInt(priceRange.value);
                priceValue.textContent = `$${this.filters.maxPrice}`;
                this.currentPage = 1;
                this.applyFilters();
            });
        }

        // Spicy level filters
        document.querySelectorAll('input[name="spicy"]').forEach(cb => {
            cb.addEventListener('change', () => {
                this.filters.spicyLevels = Array.from(document.querySelectorAll('input[name="spicy"]:checked'))
                    .map(el => parseInt(el.value));
                this.currentPage = 1;
                this.applyFilters();
            });
        });

        // Dietary filters
        document.querySelectorAll('input[name="dietary"]').forEach(cb => {
            cb.addEventListener('change', () => {
                this.filters.dietary = Array.from(document.querySelectorAll('input[name="dietary"]:checked'))
                    .map(el => el.value);
                this.currentPage = 1;
                this.applyFilters();
            });
        });

        // Sort select
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                this.sortBy = sortSelect.value;
                this.applyFilters();
            });
        }

        // View toggle
        document.querySelectorAll('.view-toggle button').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-toggle button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.viewMode = btn.dataset.view;
                this.renderDishes();
            });
        });

        // Clear filters
        const clearFiltersBtn = document.getElementById('clearFilters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => this.clearFilters());
        }

        // Reset filters (no results)
        const resetFiltersBtn = document.getElementById('resetFilters');
        if (resetFiltersBtn) {
            resetFiltersBtn.addEventListener('click', () => this.clearFilters());
        }
    }

    // Parse URL parameters
    parseUrlParams() {
        const params = new URLSearchParams(window.location.search);
        
        // Search query
        const search = params.get('search');
        if (search) {
            this.filters.search = search.toLowerCase();
            const searchInput = document.getElementById('menuSearch');
            if (searchInput) searchInput.value = search;
        }

        // Category filter
        const category = params.get('cat');
        if (category) {
            this.filters.categories = [category];
            const checkbox = document.querySelector(`input[name="category"][value="${category}"]`);
            if (checkbox) checkbox.checked = true;
        }

        // Filter type (new, popular, etc.)
        const filter = params.get('filter');
        if (filter === 'new') {
            this.sortBy = 'newest';
            const sortSelect = document.getElementById('sortSelect');
            if (sortSelect) sortSelect.value = 'newest';
        }
    }

    // Apply filters and sorting
    applyFilters() {
        let result = [...this.allDishes];

        // Search filter
        if (this.filters.search) {
            result = result.filter(dish => 
                dish.name.toLowerCase().includes(this.filters.search) ||
                dish.description.toLowerCase().includes(this.filters.search) ||
                dish.ingredients.some(ing => ing.toLowerCase().includes(this.filters.search))
            );
        }

        // Category filter
        if (this.filters.categories.length > 0) {
            result = result.filter(dish => this.filters.categories.includes(dish.category));
        }

        // Price filter
        result = result.filter(dish => dish.price <= this.filters.maxPrice);

        // Spicy level filter
        if (this.filters.spicyLevels.length > 0) {
            result = result.filter(dish => this.filters.spicyLevels.includes(dish.spicyLevel));
        }

        // Dietary filters
        if (this.filters.dietary.includes('vegetarian')) {
            result = result.filter(dish => dish.tags.includes('Vegetarian'));
        }
        if (this.filters.dietary.includes('vegan')) {
            result = result.filter(dish => dish.tags.includes('Vegan'));
        }

        // Sorting
        switch (this.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            case 'popular':
            default:
                result.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
        }

        this.filteredDishes = result;
        this.renderDishes();
        this.updateResultsInfo();
    }

    // Render dishes
    renderDishes() {
        const container = document.getElementById('dishesGrid');
        const noResults = document.getElementById('noResults');
        
        if (!container) return;

        if (this.filteredDishes.length === 0) {
            container.innerHTML = '';
            noResults?.classList.remove('d-none');
            document.getElementById('pagination').innerHTML = '';
            return;
        }

        noResults?.classList.add('d-none');

        // Pagination
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedDishes = this.filteredDishes.slice(startIndex, endIndex);

        // Render
        if (this.viewMode === 'grid') {
            container.className = 'row g-4';
            container.innerHTML = paginatedDishes.map(dish => this.renderGridItem(dish)).join('');
        } else {
            container.className = 'list-view';
            container.innerHTML = paginatedDishes.map(dish => this.renderListItem(dish)).join('');
        }

        this.renderPagination();

        // Re-initialize AOS for new elements
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    // Render grid item
    renderGridItem(dish) {
        const isInWishlist = cart.isInWishlist(dish.id);
        const hasDiscount = dish.originalPrice && dish.originalPrice > dish.price;
        
        return `
            <div class="col-md-6 col-lg-4" data-aos="fade-up">
                <div class="dish-card">
                    <div class="dish-image">
                        <a href="dish.html?id=${dish.id}">
                            <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        </a>
                        <div class="dish-badges">
                            ${dish.isNew ? '<span class="dish-badge badge-new">New</span>' : ''}
                            ${dish.isPopular ? '<span class="dish-badge badge-popular">Popular</span>' : ''}
                            ${dish.spicyLevel > 0 ? `<span class="dish-badge badge-spicy">${'<i class="fas fa-pepper-hot"></i>'.repeat(dish.spicyLevel)}</span>` : ''}
                        </div>
                        <button class="dish-wishlist ${isInWishlist ? 'active' : ''}" 
                                data-wishlist="${dish.id}" 
                                onclick="toggleWishlist(${dish.id})">
                            <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                    <div class="dish-content">
                        <span class="dish-category">${getCategoryById(dish.category)?.name || dish.category}</span>
                        <h3 class="dish-title">
                            <a href="dish.html?id=${dish.id}">${dish.name}</a>
                        </h3>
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

    // Render list item
    renderListItem(dish) {
        const isInWishlist = cart.isInWishlist(dish.id);
        const hasDiscount = dish.originalPrice && dish.originalPrice > dish.price;
        
        return `
            <div class="dish-list-item" data-aos="fade-up">
                <div class="row align-items-center">
                    <div class="col-md-3">
                        <div class="dish-image">
                            <a href="dish.html?id=${dish.id}">
                                <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                            </a>
                            <div class="dish-badges">
                                ${dish.isNew ? '<span class="dish-badge badge-new">New</span>' : ''}
                                ${dish.isPopular ? '<span class="dish-badge badge-popular">Popular</span>' : ''}
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="dish-content">
                            <span class="dish-category">${getCategoryById(dish.category)?.name || dish.category}</span>
                            <h3 class="dish-title">
                                <a href="dish.html?id=${dish.id}">${dish.name}</a>
                            </h3>
                            <div class="dish-rating">
                                <span class="stars">${generateStars(dish.rating)}</span>
                                <span class="rating-count">(${dish.reviewCount} reviews)</span>
                            </div>
                            <p class="dish-description">${dish.description}</p>
                            <div class="dish-meta">
                                <span><i class="far fa-clock"></i> ${dish.prepTime}</span>
                                <span><i class="fas fa-fire"></i> ${dish.calories} cal</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="dish-actions">
                            <div class="dish-price">
                                <span class="current-price">${formatPrice(dish.price)}</span>
                                ${hasDiscount ? `<span class="original-price">${formatPrice(dish.originalPrice)}</span>` : ''}
                            </div>
                            <button class="btn btn-primary w-100 mb-2" onclick="quickAddToCart(${dish.id})">
                                <i class="fas fa-shopping-bag"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline-primary w-100" onclick="toggleWishlist(${dish.id})">
                                <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i> ${isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Render pagination
    renderPagination() {
        const container = document.getElementById('pagination');
        if (!container) return;

        const totalPages = Math.ceil(this.filteredDishes.length / this.itemsPerPage);
        
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let html = '<ul class="pagination">';
        
        // Previous
        html += `
            <li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="menuPage.goToPage(${this.currentPage - 1}); return false;">
                    <i class="fas fa-chevron-left"></i>
                </a>
            </li>
        `;

        // Page numbers
        const maxVisible = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages, startPage + maxVisible - 1);
        
        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }

        if (startPage > 1) {
            html += `<li class="page-item"><a class="page-link" href="#" onclick="menuPage.goToPage(1); return false;">1</a></li>`;
            if (startPage > 2) {
                html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            html += `
                <li class="page-item ${i === this.currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" onclick="menuPage.goToPage(${i}); return false;">${i}</a>
                </li>
            `;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
            }
            html += `<li class="page-item"><a class="page-link" href="#" onclick="menuPage.goToPage(${totalPages}); return false;">${totalPages}</a></li>`;
        }

        // Next
        html += `
            <li class="page-item ${this.currentPage === totalPages ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="menuPage.goToPage(${this.currentPage + 1}); return false;">
                    <i class="fas fa-chevron-right"></i>
                </a>
            </li>
        `;

        html += '</ul>';
        container.innerHTML = html;
    }

    // Go to page
    goToPage(page) {
        const totalPages = Math.ceil(this.filteredDishes.length / this.itemsPerPage);
        if (page < 1 || page > totalPages) return;
        
        this.currentPage = page;
        this.renderDishes();
        
        // Scroll to top of dishes
        document.getElementById('dishesGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Update results info
    updateResultsInfo() {
        const showingCount = document.getElementById('showingCount');
        const totalCount = document.getElementById('totalCount');
        
        if (showingCount) {
            const start = (this.currentPage - 1) * this.itemsPerPage + 1;
            const end = Math.min(start + this.itemsPerPage - 1, this.filteredDishes.length);
            showingCount.textContent = this.filteredDishes.length > 0 ? `${start}-${end}` : '0';
        }
        
        if (totalCount) {
            totalCount.textContent = this.filteredDishes.length;
        }
    }

    // Clear all filters
    clearFilters() {
        this.filters = {
            categories: [],
            maxPrice: 100,
            spicyLevels: [0],
            dietary: [],
            search: ''
        };
        this.sortBy = 'popular';
        this.currentPage = 1;

        // Reset UI
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        document.querySelectorAll('input[name="spicy"][value="0"]').forEach(cb => cb.checked = true);
        
        const priceRange = document.getElementById('priceRange');
        if (priceRange) priceRange.value = 100;
        
        const priceValue = document.getElementById('priceValue');
        if (priceValue) priceValue.textContent = '$100';
        
        const searchInput = document.getElementById('menuSearch');
        if (searchInput) searchInput.value = '';
        
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) sortSelect.value = 'popular';

        // Update URL
        window.history.replaceState({}, '', 'menu.html');

        this.applyFilters();
    }
}

// Initialize menu page
let menuPage;
document.addEventListener('DOMContentLoaded', function() {
    menuPage = new MenuPage();

    // Load special offers
    const offersContainer = document.getElementById('specialOffers');
    if (offersContainer) {
        offersContainer.innerHTML = specialOffers.map(offer => `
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
                    <a href="menu.html" class="btn btn-primary w-100">Order Now</a>
                </div>
            </div>
        `).join('');
    }
});
