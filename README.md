# IvanPrasetya

Personal Portfolio Website of **Ivan Prasetya** — UI/UX Designer, Web Developer & Prompt Engineer.

Built with modern web technologies:
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & Lucide React Icons
- **Interactive Features**: 
  - Dynamic cursor color spotlight on portrait
  - Simulated interactive Swarm Build DOM inspection intro
  - Interactive role and skill switcher
  - Certificate lightbox preview
  - Projects catalog with search and category filters
  - Contact modal & direct communication links

## Getting Started

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── public/              # Static assets, hero portraits, certificates
├── src/
│   ├── app/             # Next.js App Router pages and layouts
│   ├── components/      # UI sections (Hero, Bento, About, Projects, SwarmBuild)
│   │   └── ui/          # shadcn/ui primitives (button, badge, dialog, card, etc.)
│   ├── data/            # Centralized portfolio data (projects, skills, certs)
│   └── lib/             # Utility functions
└── tailwind.config.ts   # Styling configurations
```
