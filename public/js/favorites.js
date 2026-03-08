// ========================================
// GOURMET HAVEN - FAVORITES MODULE
// Local Storage based favorites functionality
// Only shows actual dishes (meals), filters out non-dish items
// ========================================

class Favorites {
    constructor() {
        this.STORAGE_KEY = 'gourmet_favorites';
        this.items = this.loadFavorites();
        this.updateUI();
    }

    // Get all valid dish IDs from the dishes array
    getValidDishIds() {
        // Check if dishes array exists and is an array
        if (typeof dishes !== 'undefined' && Array.isArray(dishes)) {
            return dishes.map(dish => dish.id);
        }
        return [];
    }

    // Check if an ID corresponds to a valid dish
    isValidDish(dishId) {
        const validIds = this.getValidDishIds();
        return validIds.includes(dishId);
    }

    // Load favorites from Local Storage - only valid dishes
    loadFavorites() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                const favoriteIds = JSON.parse(saved);
                // Filter only valid dish IDs and convert to full dish objects
                const validDishIds = favoriteIds.filter(id => this.isValidDish(id));
                
                // Save back to localStorage to clean up any invalid IDs
                if (validDishIds.length !== favoriteIds.length) {
                    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(validDishIds));
                }
                
                // Convert IDs to full dish objects, filtering out any undefined
                return validDishIds.map(id => getDishById(id)).filter(dish => dish !== undefined && dish !== null);
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
        return [];
    }

    // Save favorites to Local Storage
    saveFavorites() {
        try {
            const favoriteIds = this.items.map(dish => dish.id);
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favoriteIds));
        } catch (error) {
            console.error('Error saving favorites:', error);
        }
    }

    // Add dish to favorites - only valid dishes allowed
    addToFavorites(dishId) {
        // Validate that this is a valid dish ID
        if (!this.isValidDish(dishId)) {
            console.warn(`Cannot add to favorites: ID ${dishId} is not a valid dish`);
            return false;
        }
        
        const dish = getDishById(dishId);
        if (!dish) return false;

        // Check if already in favorites
        if (this.isInFavorites(dishId)) return false;

        this.items.push(dish);
        this.saveFavorites();
        this.updateUI();
        
        showToast(`${dish.name} added to favorites!`, 'success');
        return true;
    }

    // Remove dish from favorites
    removeFromFavorites(dishId) {
        const dish = getDishById(dishId);
        const initialLength = this.items.length;
        
        this.items = this.items.filter(item => item.id !== dishId);
        
        if (this.items.length < initialLength) {
            this.saveFavorites();
            this.updateUI();
            
            if (dish) {
                showToast(`${dish.name} removed from favorites`);
            }
            return true;
        }
        return false;
    }

    // Toggle favorite status
    toggleFavorite(dishId) {
        if (this.isInFavorites(dishId)) {
            return this.removeFromFavorites(dishId);
        } else {
            return this.addToFavorites(dishId);
        }
    }

    // Check if dish is in favorites
    isInFavorites(dishId) {
        return this.items.some(item => item.id === dishId);
    }

    // Get all favorites
    getFavorites() {
        return [...this.items];
    }

    // Get favorites count
    getCount() {
        return this.items.length;
    }

    // Clear all favorites
    clearFavorites() {
        this.items = [];
        this.saveFavorites();
        this.updateUI();
        showToast('All favorites cleared', 'success');
    }

    // Update UI elements
    updateUI() {
        // Update favorites count badge in navigation
        const favoritesCount = document.getElementById('wishlistCount');
        if (favoritesCount) {
            const count = this.getCount();
            favoritesCount.textContent = count;
            favoritesCount.style.display = count > 0 ? 'block' : 'none';
        }

        // Update all favorite buttons on the page
        document.querySelectorAll('[data-favorite]').forEach(btn => {
            const dishId = parseInt(btn.dataset.favorite);
            const isFavorite = this.isInFavorites(dishId);
            
            btn.classList.toggle('active', isFavorite);
            
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = isFavorite ? 'fas fa-heart' : 'far fa-heart';
            }
            
            btn.title = isFavorite ? 'Remove from Favorites' : 'Add to Favorites';
        });
    }
}

// Initialize favorites
const favorites = new Favorites();

// Global toggle favorite function
function toggleFavorite(dishId) {
    const isAdded = favorites.toggleFavorite(dishId);
    
    // Update the clicked button immediately
    const btn = document.querySelector(`[data-favorite="${dishId}"]`);
    if (btn) {
        const isFavorite = favorites.isInFavorites(dishId);
        btn.classList.toggle('active', isFavorite);
        
        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = isFavorite ? 'fas fa-heart' : 'far fa-heart';
        }
        
        btn.title = isFavorite ? 'Remove from Favorites' : 'Add to Favorites';
    }
    
    // Update all UI elements
    favorites.updateUI();
    
    return isAdded;
}

// Global function to remove from favorites
function removeFromFavorites(dishId) {
    favorites.removeFromFavorites(dishId);
}

// Global function to clear all favorites
function clearAllFavorites() {
    favorites.clearFavorites();
}

// Update favorites UI on page load
document.addEventListener('DOMContentLoaded', function() {
    favorites.updateUI();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Favorites, favorites, toggleFavorite };
}
