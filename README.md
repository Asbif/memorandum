# Latimojong Board: Jejak Alam & Tradisi Sulawesi Selatan

Interactive digital learning platform for Indonesian elementary students (Grades 1–6) exploring South Sulawesi mountains, ecology, and indigenous culture.

## Stack
- HTML5 + Vanilla JavaScript (ES6+)
- Tailwind CSS (CDN)
- Three.js (CDN) for 3D mountain scene
- Zero build step, zero npm dependencies

## Features
- 5 progressive mountain sub-courses (Bulusaraung to Latimojong)
- Mountain elevation animations & preloaders
- Endemic wildlife anatomy hotspots (10 SVG animals)
- Forest survival micro-challenges
- Indigenous language quests (Makassar, Bugis, Duri, Toraja)
- Digital explorer passport & summit badges
- O2O eco-tourism vouchers
- B2C/B2B packages (free tier + paid)
- Admin dashboard with CRUD
- localStorage demo auth (not production-ready)

## Local Development

Open `index.html` directly in browser, or use any static server:

```bash
# Python
python -m http.server 8000

# Node.js (if installed)
npx serve .

# PHP
php -S localhost:8000
```

Visit `http://localhost:8000`

## Deployment

### Vercel
```bash
vercel --prod
```
or push to GitHub and import in Vercel dashboard.

### Netlify
```bash
netlify deploy --prod --dir=.
```
or drag/drop folder in Netlify dashboard.

### GitHub Pages
1. Push to GitHub repo
2. Settings → Pages → Source: main branch / root
3. Wait 1–2 minutes for build

## Demo Accounts

### Student Login
- Any name/email works (localStorage demo)
- Select Grade Phase: Fase A/B/C
- Free Tier unlocks Mount Bulusaraung automatically

### Admin Login (admin.html)
- Username: `admin`
- Password: `latimojong2026`

## File Structure
```
latimojong-board/
├── index.html          # Landing page
├── login.html          # Auth & package selection
├── course.html         # Course workspace
├── admin.html          # Admin dashboard
├── css/
│   └── style.css       # Custom styles
├── js/
│   ├── data.js         # Course/animal/package data
│   ├── motion.js       # Mountain animations & Three.js
│   ├── auth.js         # Auth logic
│   ├── course.js       # Course workspace logic
│   ├── app.js          # Landing page logic
│   └── admin.js        # Admin CRUD logic
├── vercel.json
├── netlify.toml
├── .nojekyll
└── README.md
```

## Security Notice
⚠️ This demo uses `localStorage` for authentication. NOT suitable for production. Implement proper backend auth (JWT, OAuth, session tokens) before deploying with real student data.

## License
Educational demo project. South Sulawesi ecology data sourced from public conservation databases.

## Contact
Makassar, South Sulawesi, Indonesia  
Demo project for Kurikulum Merdeka IPAS & P5 alignment
