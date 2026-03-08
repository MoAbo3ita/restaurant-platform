// ========================================
// GOURMET HAVEN - ADMIN DASHBOARD JS
// ========================================

// Check if user is admin
function checkAdminAuth() {
    const token = localStorage.getItem('gourmet_token');
    const user = JSON.parse(localStorage.getItem('gourmet_user') || '{}');
    
    if (!token || user.role !== 'admin') {
        window.location.href = '../pages/login.html';
        return false;
    }
    return true;
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check auth
    if (!checkAdminAuth()) return;
    
    // Initialize sidebar toggle
    initSidebar();
    
    // Load dashboard data
    loadDashboardStats();
    loadSalesChart();
    loadOrderStatusChart();
    loadRecentOrders();
    loadTopDishes();
});

// Sidebar functionality
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileToggle = document.getElementById('mobileSidebarToggle');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.add('open');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 991 && 
            !sidebar.contains(e.target) && 
            !mobileToggle?.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

// Load dashboard statistics
function loadDashboardStats() {
    // Mock data - in real app, fetch from API
    const stats = {
        todayOrders: 24,
        todayRevenue: 1245.50,
        totalCustomers: 1250,
        totalDishes: 156
    };
    
    document.getElementById('todayOrders').textContent = stats.todayOrders;
    document.getElementById('todayRevenue').textContent = formatCurrency(stats.todayRevenue);
    document.getElementById('totalCustomers').textContent = stats.totalCustomers.toLocaleString();
    document.getElementById('totalDishes').textContent = stats.totalDishes;
}

// Load sales chart
function loadSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Sales',
                data: [1200, 1900, 1500, 2200, 1800, 2800, 2400],
                borderColor: '#c9a962',
                backgroundColor: 'rgba(201, 169, 98, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#c9a962',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Load order status chart
function loadOrderStatusChart() {
    const ctx = document.getElementById('orderStatusChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Received', 'Preparing', 'On The Way', 'Delivered', 'Cancelled'],
            datasets: [{
                data: [5, 8, 4, 45, 2],
                backgroundColor: [
                    '#1976d2',
                    '#c2185b',
                    '#388e3c',
                    '#00796b',
                    '#c62828'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        usePointStyle: true
                    }
                }
            },
            cutout: '70%'
        }
    });
}

// Load recent orders
function loadRecentOrders() {
    const orders = [
        { id: 'GH123456', customer: 'John Doe', items: 3, total: 45.99, status: 'preparing' },
        { id: 'GH123457', customer: 'Jane Smith', items: 2, total: 32.50, status: 'on_the_way' },
        { id: 'GH123458', customer: 'Mike Johnson', items: 5, total: 78.25, status: 'delivered' },
        { id: 'GH123459', customer: 'Sarah Williams', items: 1, total: 18.99, status: 'received' },
        { id: 'GH123460', customer: 'David Brown', items: 4, total: 56.00, status: 'ready' }
    ];
    
    const tbody = document.getElementById('recentOrders');
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${order.customer}</td>
            <td>${order.items} items</td>
            <td>${formatCurrency(order.total)}</td>
            <td><span class="status-badge ${order.status}">${formatStatus(order.status)}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewOrder('${order.id}')">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Load top dishes
function loadTopDishes() {
    const dishes = [
        { name: 'Classic Beef Burger', sales: 145, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop' },
        { name: 'Margherita Pizza', sales: 132, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&h=100&fit=crop' },
        { name: 'Grilled Salmon', sales: 98, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=100&h=100&fit=crop' },
        { name: 'Chicken Alfredo', sales: 87, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=100&h=100&fit=crop' },
        { name: 'Chocolate Lava Cake', sales: 76, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=100&h=100&fit=crop' }
    ];
    
    const container = document.getElementById('topDishes');
    if (!container) return;
    
    container.innerHTML = dishes.map((dish, index) => `
        <li class="top-dish-item">
            <span class="top-dish-rank ${index < 3 ? 'top-3' : ''}">${index + 1}</span>
            <img src="${dish.image}" alt="${dish.name}" class="top-dish-image">
            <div class="top-dish-info">
                <h6>${dish.name}</h6>
                <span>${dish.sales} orders</span>
            </div>
            <span class="top-dish-sales">#${dish.sales}</span>
        </li>
    `).join('');
}

// Format currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

// Format status
function formatStatus(status) {
    const statusMap = {
        'received': 'Received',
        'confirmed': 'Confirmed',
        'preparing': 'Preparing',
        'ready': 'Ready',
        'on_the_way': 'On The Way',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

// View order
function viewOrder(orderId) {
    window.location.href = `order-detail.html?id=${orderId}`;
}

// Logout
function logout() {
    localStorage.removeItem('gourmet_token');
    localStorage.removeItem('gourmet_user');
    window.location.href = '../pages/login.html';
}

// Export functions for use in other admin pages
window.adminUtils = {
    formatCurrency,
    formatStatus,
    checkAdminAuth,
    logout
};
