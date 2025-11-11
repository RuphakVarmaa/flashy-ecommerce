# Flashy Ecommerce Website

A modern, stylish ecommerce website built with Next.js, TypeScript, and Tailwind CSS. Inspired by snitch.com with flashy images, icons, and smooth animations.

## Features

- 🎨 Modern, responsive design with flashy visuals
- 🛍️ Full shopping cart functionality
- 🖼️ Beautiful product galleries with hover effects
- ⚡ Fast and optimized with Next.js 14
- 🎯 Smooth animations and transitions
- 📱 Mobile-friendly responsive layout
- 🔍 Product search and filtering ready
- 💳 Shopping cart with quantity management
- 🔐 Google OAuth authentication
- 💾 User data stored in SQLite database

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Copy `.env.example` to `.env` (or create a `.env` file)
   - Add your Google OAuth credentials:
     ```env
     DATABASE_URL="file:./dev.db"
     NEXTAUTH_URL=http://localhost:3000
     NEXTAUTH_SECRET=your-secret-key-here
     GOOGLE_CLIENT_ID=your-google-client-id
     GOOGLE_CLIENT_SECRET=your-google-client-secret
     ```
   - Generate `NEXTAUTH_SECRET`:
     ```bash
     openssl rand -base64 32
     ```
   - Get Google OAuth credentials:
     1. Go to [Google Cloud Console](https://console.cloud.google.com/)
     2. Create a new project or select existing one
     3. Enable Google+ API
     4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
     5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
     6. Copy Client ID and Client Secret to `.env`

3. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── api/
│   │   └── auth/       # NextAuth API routes
│   ├── auth/
│   │   └── login/      # Login page
│   ├── cart/           # Shopping cart page
│   ├── products/       # Product listing and detail pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation bar with auth
│   ├── Hero.tsx        # Hero section
│   ├── ProductCard.tsx # Product card component
│   ├── CartProvider.tsx
│   └── SessionProvider.tsx
├── lib/
│   ├── prisma.ts       # Prisma client
│   └── auth.ts         # Auth helpers
├── prisma/
│   └── schema.prisma   # Database schema
├── store/
│   └── cartStore.ts    # Zustand cart state management
└── data/
    └── products.ts     # Product data
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **NextAuth.js** - Authentication
- **Prisma** - Database ORM
- **SQLite** - Database
- **Lucide React** - Icons
- **Next Image** - Optimized images

## Customization

- Add your own products in `data/products.ts`
- Customize colors in `tailwind.config.js`
- Modify components in the `components/` directory
- Update styles in `app/globals.css`

## Build for Production

```bash
npm run build
npm start
```

Enjoy your flashy ecommerce website! 🚀

