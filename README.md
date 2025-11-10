# Portfolio - Ajukrishnan

A stunning, modern portfolio website showcasing React, Tailwind CSS, and shadcn/ui capabilities with vibrant animations and smooth interactions.

## ✨ Features

- 🎨 **Modern Design**: Beautiful, responsive UI built with Tailwind CSS
- 🎭 **Vibrant Animations**: Smooth animations powered by Framer Motion
- 🧩 **shadcn/ui Components**: Reusable, accessible components
- 🌓 **Dark Mode**: Built-in theme toggle with next-themes
- 📱 **Fully Responsive**: Works seamlessly on all devices
- ⚡ **Performance**: Optimized with Next.js 14
- 🎯 **TypeScript**: Fully typed for better developer experience

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
portfolio-ajukrishnan/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx            # Root layout with theme provider
│   └── page.tsx              # Main page component
├── components/
│   ├── ui/                   # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   ├── navigation.tsx        # Navigation bar with theme toggle
│   ├── hero.tsx              # Hero section with animated intro
│   ├── about.tsx             # About section
│   ├── skills.tsx            # Skills showcase
│   ├── experience.tsx        # Work experience timeline
│   ├── projects.tsx          # Featured projects
│   └── contact.tsx           # Contact form and info
├── lib/
│   └── utils.ts              # Utility functions
└── public/
    └── Ajukrishnan_u.pdf     # Resume PDF
```

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **shadcn/ui** - High-quality component library
- **next-themes** - Theme management
- **Lucide React** - Beautiful icons
- **Radix UI** - Accessible component primitives

## 🎨 Customization

### Update Personal Information

Edit the following files to customize with your information:

- `components/hero.tsx` - Update name, title, and social links
- `components/about.tsx` - Update about section content
- `components/skills.tsx` - Update skills and technologies
- `components/experience.tsx` - Update work experience
- `components/projects.tsx` - Update featured projects
- `components/contact.tsx` - Update contact information

### Styling

- Colors and theme can be customized in `app/globals.css`
- Tailwind configuration in `tailwind.config.ts`
- Component styles use Tailwind utility classes

### Animations

- Framer Motion animations can be adjusted in each component
- Animation variants are defined within each component file

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

Made with ❤️ using React, Tailwind CSS, and shadcn/ui
