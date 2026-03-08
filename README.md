# Gourmet Haven - Restaurant Ordering Platform

A modern, full-featured restaurant ordering web platform with a professional UI/UX similar to leading food delivery services. Built with HTML, CSS, JavaScript, Bootstrap, Node.js, Express, and MongoDB.

![Gourmet Haven](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop)

## Features

### Customer Features
- **Beautiful Landing Page** - Hero section with animations, featured dishes, testimonials
- **Complete Menu Browsing** - Grid/List views with advanced filtering and sorting
- **Dish Details** - High-res images, ingredients, reviews, portion sizes, add-ons
- **Smart Shopping Cart** - Add/remove items, quantity updates, coupon codes
- **Multi-step Checkout** - Customer info, delivery address, payment methods
- **Order Tracking** - Real-time status updates with visual progress indicator
- **User Authentication** - Registration, login, password reset
- **User Dashboard** - Profile, order history, saved addresses, favorites
- **Wishlist/Favorites** - Save dishes for later
- **Search Functionality** - Fast search across menu items
- **Responsive Design** - Mobile-first, works on all devices

### Admin Features
- **Dashboard** - Sales analytics, statistics, charts
- **Order Management** - View, update status, manage all orders
- **Menu Management** - Add, edit, delete dishes with images
- **Category Management** - Organize dishes into categories
- **Customer Management** - View and manage user accounts
- **Review Management** - Moderate customer reviews
- **Offer Management** - Create and manage promotional codes
- **Analytics** - Detailed reports and insights

### Technical Features
- **Security** - JWT authentication, bcrypt password hashing, Helmet, rate limiting
- **Performance** - Lazy loading, optimized images, compression
- **Animations** - AOS scroll animations, smooth transitions
- **Responsive** - Bootstrap 5, mobile-first design
- **SEO Ready** - Semantic HTML, meta tags, structured data

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5.3.2
- AOS (Animate On Scroll)
- Swiper.js (carousels)
- Font Awesome (icons)
- Chart.js (admin charts)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt.js
- Express Validator
- Helmet (security)
- CORS
- Multer (file uploads)

## Project Structure

```
restaurant-platform/
├── public/                     # Frontend files
│   ├── index.html             # Home page
│   ├── css/
│   │   ├── style.css          # Main styles
│   │   ├── menu.css           # Menu page styles
│   │   └── auth.css           # Auth pages styles
│   ├── js/
│   │   ├── main.js            # Main JavaScript
│   │   ├── data.js            # Mock data
│   │   ├── cart.js            # Cart functionality
│   │   ├── auth.js            # Authentication
│   │   ├── menu.js            # Menu page logic
│   │   └── cart-page.js       # Cart page logic
│   └── pages/                 # Additional pages
│       ├── menu.html
│       ├── cart.html
│       ├── checkout.html
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       └── ...
├── admin/                      # Admin dashboard
│   ├── index.html
│   ├── css/
│   │   └── admin.css
│   ├── js/
│   │   └── admin.js
│   └── pages/                 # Admin sub-pages
├── server/                     # Backend API
│   ├── server.js              # Main server file
│   ├── package.json
│   ├── models/                # Database models
│   │   ├── User.js
│   │   ├── Dish.js
│   │   ├── Order.js
│   │   ├── Category.js
│   │   ├── Review.js
│   │   └── Offer.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── dishes.js
│   │   ├── orders.js
│   │   └── ...
│   └── middleware/            # Custom middleware
│       └── auth.js
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/gourmet-haven.git
cd gourmet-haven
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Create environment variables**
Create a `.env` file in the server directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gourmet_haven
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

4. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

5. **Access the application**
- Frontend: Open `public/index.html` in a browser or use a local server
- Backend API: http://localhost:5000
- Admin Dashboard: `admin/index.html`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-password` - Update password
- `POST /api/auth/forgot-password` - Request password reset

### Dishes
- `GET /api/dishes` - Get all dishes (with filters)
- `GET /api/dishes/featured` - Get featured dishes
- `GET /api/dishes/popular` - Get popular dishes
- `GET /api/dishes/new` - Get new dishes
- `GET /api/dishes/:id` - Get single dish
- `POST /api/dishes` - Create dish (Admin)
- `PUT /api/dishes/:id` - Update dish (Admin)
- `DELETE /api/dishes/:id` - Delete dish (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/all` - Get all orders (Admin)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Cancel order

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/gourmet_haven |
| JWT_SECRET | Secret key for JWT | required |
| JWT_EXPIRE | JWT expiration time | 30d |
| CLIENT_URL | Frontend URL | http://localhost:3000 |

## Screenshots

### Home Page
![Home Page](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop)

### Menu Page
![Menu Page](https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=400&fit=crop)

### Admin Dashboard
![Admin Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Images from Unsplash
- Icons from Font Awesome
- Fonts from Google Fonts
- Bootstrap team for the amazing framework

## Contact

For any inquiries, please contact:
- Email: hello@gourmethaven.com
- Website: www.gourmethaven.com

---

Built with passion for great food and amazing user experiences.
