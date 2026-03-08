// ========================================
// GOURMET HAVEN - AUTHENTICATION MODULE
// User authentication and session management
// ========================================

class Auth {
    constructor() {
        this.currentUser = this.loadSession();
        this.token = localStorage.getItem('gourmet_token');
        this.updateAuthUI();
    }

    // Load session from localStorage
    loadSession() {
        const saved = localStorage.getItem('gourmet_user');
        return saved ? JSON.parse(saved) : null;
    }

    // Save session to localStorage
    saveSession() {
        if (this.currentUser) {
            localStorage.setItem('gourmet_user', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('gourmet_user');
        }
    }

    // Generate JWT token (mock)
    generateToken(user) {
        const payload = {
            userId: user.id,
            email: user.email,
            role: user.role || 'user',
            iat: Date.now(),
            exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        };
        return btoa(JSON.stringify(payload));
    }

    // Register new user
    async register(userData) {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Check if email already exists
                const existingUser = mockUsers.find(u => u.email === userData.email);
                if (existingUser) {
                    reject({ success: false, message: 'Email already registered' });
                    return;
                }

                // Create new user
                const newUser = {
                    id: mockUsers.length + 1,
                    name: userData.name,
                    email: userData.email,
                    password: userData.password, // In real app, this would be hashed
                    phone: userData.phone || '',
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=c9a962&color=fff`,
                    addresses: [],
                    wishlist: [],
                    orders: [],
                    role: 'user',
                    createdAt: new Date().toISOString()
                };

                mockUsers.push(newUser);
                
                // Auto login after registration
                const { password, ...userWithoutPassword } = newUser;
                this.currentUser = userWithoutPassword;
                this.token = this.generateToken(newUser);
                
                localStorage.setItem('gourmet_token', this.token);
                this.saveSession();
                this.updateAuthUI();

                resolve({ 
                    success: true, 
                    message: 'Registration successful! Welcome to Gourmet Haven.',
                    user: userWithoutPassword 
                });
            }, 1000);
        });
    }

    // Login user
    async login(email, password, remember = false) {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = mockUsers.find(u => u.email === email && u.password === password);
                
                if (!user) {
                    reject({ success: false, message: 'Invalid email or password' });
                    return;
                }

                // Remove password from user object
                const { password: _, ...userWithoutPassword } = user;
                this.currentUser = userWithoutPassword;
                this.token = this.generateToken(user);
                
                localStorage.setItem('gourmet_token', this.token);
                
                if (remember) {
                    localStorage.setItem('gourmet_remember', 'true');
                }
                
                this.saveSession();
                this.updateAuthUI();

                resolve({ 
                    success: true, 
                    message: 'Login successful! Welcome back.',
                    user: userWithoutPassword 
                });
            }, 1000);
        });
    }

    // Logout user
    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('gourmet_token');
        localStorage.removeItem('gourmet_user');
        localStorage.removeItem('gourmet_remember');
        this.updateAuthUI();
        showToast('You have been logged out successfully');
        
        // Redirect to home if on protected page
        const protectedPages = ['dashboard.html', 'checkout.html', 'order-tracking.html'];
        const currentPage = window.location.pathname.split('/').pop();
        if (protectedPages.includes(currentPage)) {
            window.location.href = 'login.html';
        }
    }

    // Check if user is logged in
    isLoggedIn() {
        if (!this.token) return false;
        
        try {
            const payload = JSON.parse(atob(this.token));
            if (payload.exp < Date.now()) {
                this.logout();
                return false;
            }
            return true;
        } catch {
            return false;
        }
    }

    // Check if user is admin
    isAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    }

    // Update UI based on auth state
    updateAuthUI() {
        const loggedOutMenus = document.querySelectorAll('#loggedOutMenu, #loggedOutMenu2');
        const loggedInMenus = document.querySelectorAll('#loggedInMenu, #loggedInMenu2');
        
        if (this.isLoggedIn()) {
            loggedOutMenus.forEach(el => el.classList.add('d-none'));
            loggedInMenus.forEach(el => el.classList.remove('d-none'));
            
            // Update user name if element exists
            const userNameEl = document.getElementById('userName');
            if (userNameEl && this.currentUser) {
                userNameEl.textContent = this.currentUser.name;
            }
            
            // Update avatar if element exists
            const userAvatarEl = document.getElementById('userAvatar');
            if (userAvatarEl && this.currentUser) {
                userAvatarEl.src = this.currentUser.avatar;
            }
        } else {
            loggedOutMenus.forEach(el => el.classList.remove('d-none'));
            loggedInMenus.forEach(el => el.classList.add('d-none'));
        }
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Update user profile
    async updateProfile(updates) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({ success: false, message: 'Not logged in' });
                    return;
                }

                const userIndex = mockUsers.findIndex(u => u.id === this.currentUser.id);
                if (userIndex === -1) {
                    reject({ success: false, message: 'User not found' });
                    return;
                }

                // Update user data
                mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
                const { password, ...userWithoutPassword } = mockUsers[userIndex];
                this.currentUser = userWithoutPassword;
                this.saveSession();

                resolve({ 
                    success: true, 
                    message: 'Profile updated successfully',
                    user: userWithoutPassword 
                });
            }, 800);
        });
    }

    // Change password
    async changePassword(currentPassword, newPassword) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({ success: false, message: 'Not logged in' };
                    return;
                }

                const userIndex = mockUsers.findIndex(u => u.id === this.currentUser.id);
                if (userIndex === -1) {
                    reject({ success: false, message: 'User not found' });
                    return;
                }

                if (mockUsers[userIndex].password !== currentPassword) {
                    reject({ success: false, message: 'Current password is incorrect' });
                    return;
                }

                mockUsers[userIndex].password = newPassword;

                resolve({ 
                    success: true, 
                    message: 'Password changed successfully' 
                });
            }, 800);
        });
    }

    // Add address
    async addAddress(address) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({ success: false, message: 'Not logged in' });
                    return;
                }

                const userIndex = mockUsers.findIndex(u => u.id === this.currentUser.id);
                if (userIndex === -1) {
                    reject({ success: false, message: 'User not found' });
                    return;
                }

                const newAddress = {
                    id: Date.now(),
                    ...address
                };

                mockUsers[userIndex].addresses.push(newAddress);
                
                // Update current user
                const { password, ...userWithoutPassword } = mockUsers[userIndex];
                this.currentUser = userWithoutPassword;
                this.saveSession();

                resolve({ 
                    success: true, 
                    message: 'Address added successfully',
                    address: newAddress 
                });
            }, 600);
        });
    }

    // Delete address
    async deleteAddress(addressId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({ success: false, message: 'Not logged in' });
                    return;
                }

                const userIndex = mockUsers.findIndex(u => u.id === this.currentUser.id);
                if (userIndex === -1) {
                    reject({ success: false, message: 'User not found' });
                    return;
                }

                mockUsers[userIndex].addresses = mockUsers[userIndex].addresses.filter(
                    a => a.id !== addressId
                );
                
                // Update current user
                const { password, ...userWithoutPassword } = mockUsers[userIndex];
                this.currentUser = userWithoutPassword;
                this.saveSession();

                resolve({ 
                    success: false, message: 'Not logged in' });
                    return;
                }

                const userIndex = mockUsers.findIndex(u => u.id === this.currentUser.id);
                if (userIndex === -1) {
                    reject({ success: false, message: 'User not found' });
                    return;
                }

                mockUsers[userIndex].addresses = mockUsers[userIndex].addresses.filter(
                    a => a.id !== addressId
                );
                
                // Update current user
                const { password, ...userWithoutPassword } = mockUsers[userIndex];
                this.currentUser = userWithoutPassword;
                this.saveSession();

                resolve({ 
                    success: true, 
                    message: 'Address deleted successfully' 
                });
            }, 600);
        });
    }

    // Request password reset
    async requestPasswordReset(email) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = mockUsers.find(u => u.email === email);
                if (!user) {
                    reject({ success: false, message: 'Email not found' });
                    return;
                }

                // In real app, send email with reset link
                resolve({ 
                    success: true, 
                    message: 'Password reset instructions sent to your email' 
                });
            }, 1000);
        });
    }
}

// Initialize auth
const auth = new Auth();

// Logout function for global access
function logout() {
    auth.logout();
}

// Check authentication for protected pages
function requireAuth() {
    if (!auth.isLoggedIn()) {
        showToast('Please login to access this page', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
        }, 1500);
        return false;
    }
    return true;
}

// Check if user is admin
function requireAdmin() {
    if (!auth.isLoggedIn() || !auth.isAdmin()) {
        showToast('Admin access required', 'error');
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1500);
        return false;
    }
    return true;
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validatePhone(phone) {
    const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return re.test(phone);
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + 'Error');
    
    if (field) {
        field.classList.add('is-invalid');
    }
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + 'Error');
    
    if (field) {
        field.classList.remove('is-invalid');
    }
    if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
    }
}

function clearAllErrors() {
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    document.querySelectorAll('.invalid-feedback').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}

// Initialize login form
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            clearAllErrors();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember')?.checked || false;
            
            let hasError = false;
            
            if (!email) {
                showFieldError('email', 'Email is required');
                hasError = true;
            } else if (!validateEmail(email)) {
                showFieldError('email', 'Please enter a valid email');
                hasError = true;
            }
            
            if (!password) {
                showFieldError('password', 'Password is required');
                hasError = true;
            }
            
            if (hasError) return;
            
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Logging in...';
            
            try {
                const result = await auth.login(email, password, remember);
                showToast(result.message, 'success');
                
                // Redirect after login
                const urlParams = new URLSearchParams(window.location.search);
                const redirect = urlParams.get('redirect') || '../index.html';
                
                setTimeout(() => {
                    window.location.href = decodeURIComponent(redirect);
                }, 1000);
            } catch (error) {
                showToast(error.message, 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }

    // Initialize register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            clearAllErrors();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const terms = document.getElementById('terms')?.checked || false;
            
            let hasError = false;
            
            if (!name) {
                showFieldError('name', 'Full name is required');
                hasError = true;
            }
            
            if (!email) {
                showFieldError('email', 'Email is required');
                hasError = true;
            } else if (!validateEmail(email)) {
                showFieldError('email', 'Please enter a valid email');
                hasError = true;
            }
            
            if (!phone) {
                showFieldError('phone', 'Phone number is required');
                hasError = true;
            } else if (!validatePhone(phone)) {
                showFieldError('phone', 'Please enter a valid phone number');
                hasError = true;
            }
            
            if (!password) {
                showFieldError('password', 'Password is required');
                hasError = true;
            } else if (!validatePassword(password)) {
                showFieldError('password', 'Password must be at least 6 characters');
                hasError = true;
            }
            
            if (password !== confirmPassword) {
                showFieldError('confirmPassword', 'Passwords do not match');
                hasError = true;
            }
            
            if (!terms) {
                showToast('Please accept the terms and conditions', 'warning');
                hasError = true;
            }
            
            if (hasError) return;
            
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Creating account...';
            
            try {
                const result = await auth.register({ name, email, phone, password });
                showToast(result.message, 'success');
                
                setTimeout(() => {
                    window.location.href = '../index.html';
                }, 1500);
            } catch (error) {
                showToast(error.message, 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }

    // Initialize forgot password form
    const forgotForm = document.getElementById('forgotPasswordForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            clearAllErrors();
            
            const email = document.getElementById('email').value.trim();
            
            if (!email || !validateEmail(email)) {
                showFieldError('email', 'Please enter a valid email');
                return;
            }
            
            const submitBtn = forgotForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Sending...';
            
            try {
                const result = await auth.requestPasswordReset(email);
                showToast(result.message, 'success');
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } catch (error) {
                showToast(error.message, 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Reset Link';
            }
        });
    }

    // Password visibility toggle
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.querySelector(this.dataset.target);
            if (input) {
                const type = input.type === 'password' ? 'text' : 'password';
                input.type = type;
                this.innerHTML = type === 'password' ? '<i class="far fa-eye"></i>' : '<i class="far fa-eye-slash"></i>';
            }
        });
    });

    // Clear errors on input
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function() {
            clearFieldError(this.id);
        });
    });
});
