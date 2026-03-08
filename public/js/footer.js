// ========================================
// GOURMET HAVEN - SHARED FOOTER COMPONENT
// Dynamically injects footer into all pages
// ========================================

const FooterComponent = {
    // Footer HTML template
    getFooterHTML: function() {
        const basePath = this.getBasePath();
        
        return `
    <!-- Footer -->
    <footer class="footer">
        <div class="footer-top">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-4 col-md-6">
                        <div class="footer-widget">
                            <a href="${basePath}index.html" class="footer-brand">
                                <span class="brand-icon"><i class="fas fa-utensils"></i></span>
                                <span class="brand-text">Gourmet Haven</span>
                            </a>
                            <p>Experience culinary excellence with our chef-crafted dishes. From farm to table, we deliver perfection in every bite.</p>
                            <div class="footer-social">
                                <a href="https://www.facebook.com/share/18HgigF6gj/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                                <a href="https://www.instagram.com/mo_abo3ita/" target="_blank"><i class="fab fa-instagram"></i></a>
                                <a href="https://wa.me/201559160083" target="_blank"><i class="fab fa-whatsapp"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-2 col-md-6">
                        <div class="footer-widget">
                            <h4>Quick Links</h4>
                            <ul class="footer-links">
                                <li><a href="${basePath}index.html">Home</a></li>
                                <li><a href="${basePath}pages/menu.html">Menu</a></li>
                                <li><a href="${basePath}pages/categories.html">Categories</a></li>
                                <li><a href="${basePath}pages/favorites.html">Favorites</a></li>
                                <li><a href="${basePath}pages/about.html">About Us</a></li>
                                <li><a href="${basePath}pages/contact.html">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-lg-2 col-md-6">
                        <div class="footer-widget">
                            <h4>Categories</h4>
                            <ul class="footer-links">
                                <li><a href="${basePath}pages/category.html?cat=main-meals">Main Meals</a></li>
                                <li><a href="${basePath}pages/category.html?cat=appetizers">Appetizers</a></li>
                                <li><a href="${basePath}pages/category.html?cat=salads">Salads</a></li>
                                <li><a href="${basePath}pages/category.html?cat=desserts">Desserts</a></li>
                                <li><a href="${basePath}pages/category.html?cat=drinks">Drinks</a></li>
                                <li><a href="${basePath}pages/category.html?cat=kids-meals">Kids Meals</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="footer-widget">
                            <h4>Contact Info</h4>
                            <ul class="footer-contact">
                                <li>
                                    <i class="fas fa-map-marker-alt"></i>
                                    <span>123 Gourmet Street, Culinary District<br>New York, NY 10001</span>
                                </li>
                                <li>
                                    <i class="fas fa-phone"></i>
                                    <span>+1 (555) 123-4567</span>
                                </li>
                                <li>
                                    <i class="fas fa-envelope"></i>
                                    <span>hello@gourmethaven.com</span>
                                </li>
                                <li>
                                    <i class="fas fa-clock"></i>
                                    <span>Mon-Sun: 10AM - 11PM</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-md-6">
                        <p class="copyright">&copy; 2026 By Mohamed Hany. All rights reserved.</p>
                    </div>
                    <div class="col-md-6">
                        <div class="footer-bottom-links">
                            <a href="${basePath}pages/privacy.html">Privacy Policy</a>
                            <a href="${basePath}pages/terms.html">Terms of Service</a>
                            <a href="${basePath}pages/refund.html">Refund Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
        `;
    },

    // Determine base path based on current page location
    getBasePath: function() {
        const path = window.location.pathname;
        
        // If we're in the pages directory, go up one level
        if (path.includes('/pages/')) {
            return '../';
        }
        
        // If we're at root or in index.html
        return './';
    },

    // Inject footer into the page
    inject: function() {
        // Find existing footer and replace it, or append to body before closing
        const existingFooter = document.querySelector('footer.footer');
        
        if (existingFooter) {
            // Replace existing footer
            existingFooter.outerHTML = this.getFooterHTML();
        } else {
            // Find toast container or append to body
            const toastContainer = document.querySelector('.toast-container');
            if (toastContainer) {
                toastContainer.insertAdjacentHTML('beforebegin', this.getFooterHTML());
            } else {
                document.body.insertAdjacentHTML('beforeend', this.getFooterHTML());
            }
        }
    },

    // Initialize on page load
    init: function() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.inject());
        } else {
            this.inject();
        }
    }
};

// Auto-initialize footer
FooterComponent.init();
