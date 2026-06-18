# TechStore - E-commerce Application

A complete e-commerce web application built with **Next.js 16**, **MongoDB**, **TypeScript**, and **Tailwind CSS**. The application includes user authentication, product catalog, shopping cart, favorites system, and multi-language support (English, Spanish, Portuguese).

## Features

### 1. **Product Catalog**
- Browse products with infinite scroll capability
- Product cards display image, name, price, and rating
- Favorite star toggle for quick access
- Products visible without authentication

### 2. **Product Details**
- Dynamic route-based product pages (`/products/[id]`)
- Extended product descriptions and specifications
- Stock information display
- Add to cart with quantity selector

### 3. **User Authentication**
- User registration with welcome email notification
- Secure login with JWT tokens
- Session persistence with localStorage
- User profile display in navbar
- Protected routes for cart and favorites

### 4. **Shopping Cart**
- Add/remove items from cart
- Quantity management
- Real-time cart total calculation
- Checkout functionality with order creation
- Tax calculation (10% included in demo)

### 5. **Favorites System**
- Toggle products as favorites
- Dedicated favorites page (`/favorites`)
- Requires authentication
- Visual indication of favorited items

### 6. **Internationalization (i18n)**
- Full multi-language support:
  - **English (en)**
  - **Spanish (es)**
  - **Portuguese (pt)**
- Language switcher in navbar
- All UI text translated
- Persistent language selection

### 7. **Email Integration**
- Welcome email on user registration (Resend integration)
- Daily cron job for sales reports
- Order confirmation emails after checkout

## Technology Stack

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **react-i18next** - Internationalization

### Backend
- **Node.js** - JavaScript runtime
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Resend** - Email service (optional)

### Development
- **ESLint** - Code quality
- **Next.js built-in APIs** - Server-side rendering & API routes

## Project Structure

```
src/
├── app/
│   ├── api/                    # API routes (backend)
│   │   ├── auth/              # Authentication endpoints
│   │   ├── products/          # Product catalog endpoints
│   │   ├── cart/              # Shopping cart endpoints
│   │   ├── favorites/         # Favorites endpoints
│   │   └── checkout/          # Checkout endpoint
│   ├── layout.tsx             # Root layout wrapper
│   ├── page.tsx               # Home page with product catalog
│   ├── login/                 # Login page
│   ├── register/              # Registration page
│   ├── cart/                  # Shopping cart page
│   ├── favorites/             # Favorites page
│   ├── products/
│   │   └── [id]/             # Product detail page
│   └── providers.tsx          # Context providers (i18n, themes)
├── components/
│   ├── ProductCard.tsx        # Reusable product card component
│   └── Navbar.tsx             # Navigation bar with language selector
├── services/                  # Service layer (API calls)
│   ├── auth.ts               # Authentication operations
│   ├── products.ts           # Product operations
│   ├── cart.ts               # Shopping cart operations
│   └── favorites.ts          # Favorites operations
├── database/
│   └── models/               # MongoDB schemas
│       ├── User.ts
│       ├── Product.ts
│       ├── Cart.ts
│       ├── Favorite.ts
│       └── Sale.ts
├── lib/
│   └── mongodb.ts            # MongoDB connection handler
├── types/
│   └── index.ts              # TypeScript type definitions
├── i18n/
│   ├── translations.ts       # Translation strings
│   └── config.ts             # i18n configuration
└── globals.css               # Global styles
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  name: String,
  password: String (hashed),
  createdAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  extendedDescription: String,
  price: Number,
  image: String (URL),
  stock: Number,
  specifications: Map,
  category: String,
  rating: Number,
  createdAt: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  items: [{
    productId: String,
    quantity: Number,
    price: Number
  }],
  updatedAt: Date
}
```

### Favorites Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  productId: String,
  addedAt: Date,
  unique index: [userId, productId]
}
```

### Sales Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  items: [{
    productId: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: "pending" | "completed" | "cancelled",
  createdAt: Date
}
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB Atlas account (or local MongoDB)
- Resend API key (for email functionality - optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simulacro_nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` and fill in:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Secret key for JWT signing
   - `RESEND_API_KEY` - Optional, for email functionality

4. **Seed sample data (optional)**
   ```bash
   npm run seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
# Development server (hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Seed sample products into database
npm run seed
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Authenticate user
- `GET /api/auth/me` - Get current authenticated user

### Products
- `GET /api/products` - Get all products (with optional category filter)
- `GET /api/products/[id]` - Get single product details

### Cart
- `GET /api/cart` - Get user's shopping cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove/[productId]` - Remove item from cart
- `DELETE /api/cart/clear` - Empty entire cart
- `POST /api/checkout` - Complete purchase

### Favorites
- `GET /api/favorites` - Get all favorite products
- `POST /api/favorites/[productId]` - Toggle favorite status
- `GET /api/favorites/check/[productId]` - Check if product is favorited

## Architecture Highlights

### Service Layer
All API calls are abstracted through a service layer (`src/services/`) to keep views clean and decoupled from network logic. Views never call `fetch()` directly.

### Component Reusability
The `ProductCard` component accepts props for display and event handling, making it fully reusable across catalog and favorites pages.

### Type Safety
Comprehensive TypeScript types ensure code reliability and provide excellent IDE support.

### Responsive Design
Tailwind CSS grid system ensures the application works seamlessly on mobile, tablet, and desktop devices.

## Multi-Language Support

The application supports 3 languages with a language switcher in the navbar:

```javascript
// Change language
i18n.changeLanguage('es'); // Spanish
i18n.changeLanguage('pt'); // Portuguese
i18n.changeLanguage('en'); // English (default)
```

Language preference persists in browser storage.

## Email Integration

### Welcome Email
Automatically sent when users register:
```
Subject: Welcome to TechStore
Body: Greeting with account information
```

### Daily Sales Report
Cron job runs daily at 9 AM to send sales report:
```
Subject: Daily Sales Report
Body: Sales summary for the current month
```

## Security Considerations

- JWT tokens stored in `localStorage` (consider moving to secure HTTP-only cookies for production)
- Passwords should be hashed with bcrypt before storing (currently using plain text for demo)
- CSRF protection should be implemented for production
- Rate limiting recommended for API endpoints
- Input validation implemented on API routes
- Environment variables for sensitive data

## Performance Optimizations

- MongoDB connection caching in serverless environment
- Lean queries to reduce payload size
- Image optimization with Next.js Image component (can be implemented)
- Code splitting through Next.js dynamic imports (can be implemented)

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Product search and filtering
- [ ] User reviews and ratings
- [ ] Admin dashboard for product management
- [ ] Order tracking and history
- [ ] Wishlist functionality
- [ ] Product recommendations
- [ ] Dark mode support
- [ ] PWA capabilities
- [ ] Advanced analytics

## Troubleshooting

### MongoDB Connection Error
If you get `querySrv ECONNREFUSED`:
- The code automatically uses public DNS (8.8.8.8, 1.1.1.1) in development
- For production, ensure MongoDB Atlas whitelist includes your IP
- If using mongodb+srv URL fails, try standard connection string without +srv

### Email Not Sending
- Verify Resend API key in `.env.local`
- Check email configuration in API routes
- Monitor Resend dashboard for failed sends

### CORS Issues
- API routes are same-origin, CORS not needed
- If integrating external APIs, configure CORS headers

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is MIT licensed - see LICENSE file for details.

## Support

For issues and questions:
- Open an issue on the repository
- Check existing documentation
- Review error logs in console/server

---

**Built with ❤️ using Next.js**
