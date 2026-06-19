# Pratik Singh — Personal Portfolio

A modern, premium personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Dark-first design** with purple/blue gradients and glassmorphism cards
- **Animated particle background** with mouse interaction
- **Custom animated cursor** (desktop)
- **Typing effect** hero section with role rotation
- **Animated statistics** counters on scroll
- **Project filtering** by category
- **Live GitHub repositories** via GitHub API
- **Scroll progress indicator**
- **Loading screen** with smooth transition
- **Contact form** with simulated submission
- **Fully responsive** — mobile-first
- **SEO optimized** with Open Graph meta tags
- **Smooth scroll animations** via Framer Motion

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or unzip the project
cd pratik-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔧 Customization

### Personal Info
Edit `src/data/portfolio.ts` to update:
- Name, roles, tagline, email, location
- GitHub & LinkedIn URLs (GitHub section fetches repos from this URL)
- Skills, projects, experience, hackathons, achievements

### GitHub Repositories
The GitHub section fetches public repositories using the GitHub REST API from the username extracted from `personalInfo.github`. Update the URL to your GitHub profile.

### Resume
Add your resume PDF at `public/resume.pdf` — the "Download Resume" button links to it.

### Colors
Edit `tailwind.config.js` to change the color palette. The key colors are:
- `background`: `#0B0F19`
- `primary`: `#7c3aed` (violet)
- `accent`: `#3b82f6` (blue)

## 📦 Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

Build output goes to `dist/`.

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Vite — click **Deploy**
4. Your site is live at `https://your-project.vercel.app`

Or use the CLI:
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages

1. Update `vite.config.ts` — set `base` to your repo name:
```ts
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

2. Install the deploy package:
```bash
npm install --save-dev gh-pages
```

3. Add to `package.json` scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

Your site will be at `https://yourusername.github.io/your-repo-name/`

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

Or connect your GitHub repo in Netlify dashboard with build command `npm run build` and publish directory `dist`.

## 📁 Project Structure

```
pratik-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← Add your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Hackathons.tsx
│   │   ├── Achievements.tsx
│   │   ├── GitHubSection.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── ParticleBackground.tsx
│   │   └── CustomCursor.tsx
│   ├── data/
│   │   └── portfolio.ts    ← Edit your info here
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   ├── useTypingEffect.ts
│   │   └── useCounter.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Vite | Build tool |
| GitHub API | Repository fetching |

## 📝 License

MIT — feel free to use this as a template for your own portfolio.

---

Built with ❤️ by Pratik Singh
