# TechStore Setup Guide

## Database Setup

### MongoDB Atlas Configuration

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account
   - Create a new project called "techstore"

2. **Create a Cluster**
   - Select "Build a Database"
   - Choose "M0 Free" tier (suitable for development)
   - Select a cloud provider (AWS recommended)
   - Create the cluster

3. **Setup Security**
   - Go to Network Access
   - Click "Add IP Address"
   - Add `0.0.0.0/0` for development (restrict in production)
   - Create a Database User with username and password

4. **Get Connection String**
   - Go to "Database" > "Clusters"
   - Click "Connect" on your cluster
   - Select "Drivers" tab
   - Copy the connection string
   - Replace `<password>` with your database password

5. **Add to .env.local**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```

## Email Setup (Optional)

### Using Resend

1. **Create Resend Account**
   - Go to [Resend.com](https://resend.com)
   - Sign up for free account
   - Create API key in dashboard

2. **Add to .env.local**
   ```
   RESEND_API_KEY=your_api_key_here
   ```

3. **Test Email**
   - Use Resend test mode during development
   - Switch to production when ready

### Using Gmail SMTP (Alternative)

1. **Enable 2-factor authentication** in Google Account
2. **Create App Password**
   - Go to [Google Account Settings](https://myaccount.google.com)
   - Security > App passwords
   - Generate password for "Mail"
3. **Add to .env.local**
   ```
   EMAIL_USER=your.email@gmail.com
   EMAIL_PASSWORD=app_password_here
   ```

## Initial Data Setup

### Seed Sample Products

```bash
npm run seed
```

This populates the database with 8 sample tech products for testing.

### Sample Test Users

Create test users through the registration page or database:

```javascript
// User 1
{
  email: "user@example.com",
  name: "John Doe",
  password: "password123"
}

// User 2
{
  email: "admin@example.com",
  name: "Admin User",
  password: "admin123"
}
```

## Environment Variables

Create `.env.local` file in project root:

```bash
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_in_production

# Email (Optional)
RESEND_API_KEY=your_resend_api_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

## Running the Application

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Daily Cron Job Setup

### Using Vercel Cron Functions

1. Create `src/app/api/cron/daily-report/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  // Verify cron secret
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Generate and send daily sales report
    // TODO: Implement report generation
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
```

2. Add to `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/daily-report",
      "schedule": "0 9 * * *"
    }
  ]
}
```

### Using External Cron Service (EasyCron, etc)

1. Add to `vercel.json`:
   ```
   CRON_SECRET=your_secret_key
   ```

2. Set up cron to call:
   ```
   https://yourapp.vercel.app/api/cron/daily-report
   Authorization: Bearer your_secret_key
   ```

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/techstore.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Add environment variables:
     - `MONGODB_URI`
     - `JWT_SECRET`
     - `RESEND_API_KEY` (if using)
   - Deploy

3. **Configure Custom Domain**
   - Vercel automatically assigns `yourproject.vercel.app`
   - Add custom domain in Vercel settings

## Testing Checklist

### Product Catalog
- [ ] Browse products on home page
- [ ] Click product for details
- [ ] See extended description and specs
- [ ] Add product to favorites (without login, shows redirect)

### Authentication
- [ ] Register new user (welcome email sent)
- [ ] Login with credentials
- [ ] Logout functionality works
- [ ] Favorites page requires authentication

### Shopping Cart
- [ ] Add items to cart
- [ ] Adjust quantities
- [ ] Remove items
- [ ] Calculate total correctly
- [ ] Checkout completes successfully

### Favorites
- [ ] Toggle star on product cards
- [ ] View favorites page
- [ ] Remove from favorites
- [ ] Persists across sessions (authenticated)

### Internationalization
- [ ] Switch languages (English, Spanish, Portuguese)
- [ ] All text translates correctly
- [ ] Language persists on reload

### Email
- [ ] Welcome email on register
- [ ] Daily report email (check scheduled time)

## Troubleshooting

### MongoDB Connection Issues

**Error: `querySrv ECONNREFUSED`**
- Development: Automatically uses public DNS
- Production: Whitelist your IP in MongoDB Atlas Network Access

**Error: `Authentication failed`**
- Verify username and password in connection string
- Ensure user has correct database permissions

### Email Not Sending

**Check Resend Dashboard**
- Verify API key is correct
- Check spam folder for test emails
- Enable test mode in development

**SMTP Issues**
- Verify email and password
- Check Gmail app-specific password
- Disable "Less secure apps" block if using Gmail

### JWT Errors

**Error: `jwt malformed`**
- Verify `JWT_SECRET` is set in `.env.local`
- Token is correctly formatted

**Error: `jwt expired`**
- Tokens expire after 30 days
- User needs to login again

## Performance Tips

1. **Optimize Images**
   - Use Next.js Image component
   - Compress product images
   - Serve from CDN

2. **Database Indexes**
   - Ensure indexes on `email`, `userId`, `productId`
   - Monitor slow queries

3. **Caching**
   - Use browser caching for static assets
   - Cache product data on client side
   - Consider Redis for sessions

4. **Code Splitting**
   - Use dynamic imports for heavy components
   - Code split by route

## Next Steps

1. ✅ Complete initial setup (this guide)
2. ✅ Seed sample data
3. ✅ Test all features
4. ⬜️ Add payment integration (Stripe)
5. ⬜️ Setup CI/CD pipeline
6. ⬜️ Add product search
7. ⬜️ Implement admin dashboard
8. ⬜️ Setup analytics

---

For more information, see [README.md](./README.md)
