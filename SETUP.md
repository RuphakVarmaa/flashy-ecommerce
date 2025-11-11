# Authentication Setup Guide

Follow these steps to set up Google OAuth authentication for your ecommerce website.

## Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** → **Library**
4. Search for "Google+ API" and enable it
5. Go to **APIs & Services** → **Credentials**
6. Click **Create Credentials** → **OAuth 2.0 Client ID**
7. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in the required information
   - Add your email to test users
8. Create OAuth 2.0 Client ID:
   - Application type: **Web application**
   - Name: Flashy Ecommerce (or any name)
   - Authorized redirect URIs: 
     - `http://localhost:3000/api/auth/callback/google`
     - (For production, add your production URL)
9. Copy the **Client ID** and **Client Secret**

## Step 2: Set Up Environment Variables

1. Create a `.env` file in the root directory (copy from `.env.example` if it exists)
2. Add the following variables:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
```

3. Generate `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```
   Copy the output and paste it as the value for `NEXTAUTH_SECRET`

4. Paste your Google OAuth credentials:
   - Replace `your-google-client-id-here` with your Client ID
   - Replace `your-google-client-secret-here` with your Client Secret

## Step 3: Set Up Database

Run these commands to initialize the database:

```bash
# Generate Prisma Client
npx prisma generate

# Create database and run migrations
npx prisma migrate dev --name init
```

This will:
- Create a SQLite database file (`dev.db`)
- Create all necessary tables (User, Account, Session, etc.)

## Step 4: Start the Development Server

```bash
npm run dev
```

## Step 5: Test Authentication

1. Navigate to `http://localhost:3000`
2. Click on the user icon in the navbar
3. You'll be redirected to `/auth/login`
4. Click "Continue with Google"
5. Sign in with your Google account
6. You'll be redirected back to the homepage
7. Your user info should now appear in the navbar

## Troubleshooting

### "Invalid credentials" error
- Double-check your `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`
- Make sure the redirect URI matches exactly: `http://localhost:3000/api/auth/callback/google`

### Database errors
- Make sure you've run `npx prisma generate` and `npx prisma migrate dev`
- Check that `DATABASE_URL` is set correctly in `.env`

### Session not persisting
- Verify `NEXTAUTH_SECRET` is set and is a valid base64 string
- Check that `NEXTAUTH_URL` matches your current URL

## Production Setup

For production deployment:

1. Update `NEXTAUTH_URL` to your production domain
2. Add production redirect URI in Google Cloud Console
3. Use a production database (PostgreSQL, MySQL, etc.) instead of SQLite
4. Update `DATABASE_URL` in your production environment
5. Keep your `.env` file secure and never commit it to version control

