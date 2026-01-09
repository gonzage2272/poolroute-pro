# PoolRoute Pro

**Customer Management Software for Pool Service Professionals**

A simple, focused CRM built specifically for independent pool service operators. No bloat, no generic features — just what you need to manage your route.

## Features

- 🏊 **Pool-specific fields**: Pool type, surface, size, heater, salt system
- 📅 **Route management**: Organize customers by service day
- 🔑 **Gate codes & access notes**: Never forget how to get in
- 💰 **Revenue tracking**: See your monthly income at a glance
- 📱 **Mobile-friendly**: Works great on phones and tablets
- 💾 **Auto-save**: Data persists in browser storage

## Deployment Instructions

### Option 1: Deploy to Vercel (Recommended - Free)

1. **Create accounts** (if you don't have them):
   - Go to [github.com](https://github.com) and create a free account
   - Go to [vercel.com](https://vercel.com) and sign up with your GitHub account

2. **Upload this code to GitHub**:
   - Go to [github.com/new](https://github.com/new)
   - Name your repository (e.g., "poolroute-pro")
   - Click "Create repository"
   - Upload all the files from this folder

3. **Deploy on Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import" next to your GitHub repository
   - Click "Deploy"
   - Wait ~1 minute for it to build
   - You'll get a free URL like `poolroute-pro.vercel.app`

4. **Custom domain (optional)**:
   - In Vercel, go to your project Settings → Domains
   - Add your custom domain (e.g., poolroutepro.com)
   - Follow the DNS instructions provided

### Option 2: Deploy to Netlify (Also Free)

1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the entire `poolroute-pro` folder onto Netlify
3. Done! You'll get a URL like `poolroute-pro.netlify.app`

## Running Locally (For Development)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Selling to Clients

### Pricing Ideas
- **Per-user license**: $10-25/month per user
- **One-time fee**: $200-500 lifetime access
- **Freemium**: Free for up to 20 pools, paid for more

### Important Notes for Selling

This version stores data in the browser's localStorage. This means:
- ✅ Data persists on the same device/browser
- ✅ No server costs for you
- ⚠️ Data doesn't sync between devices
- ⚠️ Clearing browser data will delete customers

**For a multi-device/cloud version**, you'd need to add a backend database. Let me know if you want help with that upgrade!

## Support

Need help or want to add features? Just ask!
