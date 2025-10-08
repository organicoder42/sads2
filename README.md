# Science at Digital Speed

A modern knowledge hub exploring how AI is accelerating scientific discovery in drug development, computational biology, and beyond.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
scienceatdigitalspeed/
├── app/                      # Next.js app router pages
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── articles/            # Articles pages
│   ├── topics/              # Topics pages
│   ├── about/               # About page
│   └── glossary/            # Glossary page
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   └── ...
├── content/                 # MDX content
│   └── articles/            # Article MDX files
├── lib/                     # Utilities
│   ├── content.ts           # Content management
│   └── utils.ts             # Helper functions
└── public/                  # Static assets
```

## 📝 Adding New Articles

Create a new `.mdx` file in `content/articles/`:

```mdx
---
title: "Your Article Title"
description: "Brief description"
date: "2025-01-15"
author: "Author Name"
category: "Drug Discovery" # or "Computational Biology", "AI Tools", "Future Science", "Pioneers"
tags: ["tag1", "tag2", "tag3"]
featured: true # optional
---

## Your Content Here

Write your article content using Markdown...
```

## 🎨 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **MDX** for content management
- **Dark/Light Mode** toggle
- **Responsive Design** (mobile-first)
- **SEO Optimized** with metadata
- **Fast Performance** with static generation

## 🎯 Content Categories

1. **Drug Discovery** - AI-accelerated pharmaceutical development
2. **Computational Biology** - Protein folding, genomics, simulations
3. **AI Tools** - ML frameworks for scientific research
4. **Future Science** - Emerging technologies and innovations
5. **Pioneers** - Visionaries shaping AI and science

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Content**: MDX with next-mdx-remote
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Formatting**: date-fns

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
4. Deploy!

## 🔧 Configuration

### Custom Domain

Update `metadataBase` in `app/layout.tsx`:

```typescript
metadataBase: new URL('https://yourdomain.com'),
```

### Color Scheme

Edit the color palette in `tailwind.config.js`:

```javascript
colors: {
  science: { /* blue shades */ },
  tech: { /* purple shades */ },
}
```

## 📄 License

MIT License - feel free to use this project as a template for your own knowledge hub!

## 🤝 Contributing

This is an open-source template. Feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📧 Contact

For questions or feedback about Science at Digital Speed, visit our [About](/about) page.

---

**Built with** ❤️ **using Next.js, TypeScript, and Tailwind CSS**

*This is an AI-powered knowledge hub exploring the future of scientific discovery.*
