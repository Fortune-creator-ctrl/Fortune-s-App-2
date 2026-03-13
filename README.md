# MedicOS 🩺
### The Complete Medical Student Operating System
**University of Ibadan · MBBS Preclinical**

> 100 state-of-the-art features across 8 modules — engineered for preclinical medical students at UI Ibadan.

---

## 🚀 Deploy to Vercel in 5 Minutes

### Option A: Deploy via Vercel Website (Easiest — No Terminal)

1. **Create a GitHub account** at [github.com](https://github.com) if you don't have one
2. **Create a new repository** on GitHub called `medicos` (set it to Public)
3. **Upload all these files** by dragging the entire `medicos` folder into the GitHub repository browser
4. Go to **[vercel.com](https://vercel.com)** and sign up/log in with your GitHub account
5. Click **"Add New Project"**
6. Select your `medicos` repository from the list
7. Vercel auto-detects Next.js — just click **"Deploy"**
8. ✅ Your app is live at `https://medicos.vercel.app` (or similar) in ~2 minutes

---

### Option B: Deploy via Terminal (Fastest if you have Node.js)

```bash
# 1. Install dependencies
npm install

# 2. Test locally first
npm run dev
# → Open http://localhost:3000

# 3. Install Vercel CLI
npm install -g vercel

# 4. Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - Project name: medicos
# - Directory: ./
# - Auto-detected Next.js settings: Y

# ✅ Your live URL is printed in the terminal
```

---

### Option C: One-Click via Vercel Button

Once your code is on GitHub, you can share this URL to let anyone deploy it:

```
https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/medicos
```

---

## 📁 Project Structure

```
medicos/
├── app/
│   ├── layout.tsx        ← Root layout with fonts + metadata
│   ├── page.tsx          ← Main page (tab controller)
│   └── globals.css       ← Global styles + animations
├── components/
│   ├── Navbar.tsx        ← Sticky top navigation
│   ├── FeaturesTab.tsx   ← All 100 features with search + filter
│   ├── FeatureCard.tsx   ← Individual feature card
│   ├── FeatureModal.tsx  ← Feature detail modal
│   └── HowToTab.tsx      ← Get Started guide
├── lib/
│   └── data.ts           ← All 100 features + 8 modules (single source of truth)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── vercel.json
└── .gitignore
```

---

## ✨ Features

| Module | Count |
|--------|-------|
| 1. Slide & Note Engine | 13 |
| 2. Active Recall & Memory | 12 |
| 3. Past Question Vault | 12 |
| 4. CA & Exam Management | 11 |
| 5. Lab & Practical Tools | 13 |
| 6. Study Intelligence & Analytics | 12 |
| 7. Deep Focus & Anti-Distraction | 10 |
| 8. Wellness, Community & Career | 17 |
| **TOTAL** | **100** |

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** — fully typed
- **Tailwind CSS** — utility styling
- **Google Fonts** — Playfair Display + DM Sans
- **Zero external dependencies** beyond Next.js core

---

## 🏗 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Add More Features

All feature data lives in `lib/data.ts`. To add a new feature:

```typescript
{ 
  id: 101, 
  icon: "🆕", 
  name: "Your Feature Name", 
  tag: "CATEGORY", 
  desc: "Description of what this feature does for the student." 
}
```

Add it to whichever module array makes sense. That's it — the UI updates automatically.

---

Built with ❤️ for UI Ibadan MBBS students.
