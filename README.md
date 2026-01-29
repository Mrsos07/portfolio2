# Professional Portfolio Framework

A modern, bilingual (Arabic/English) portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features a beautiful blue gradient color scheme and fully responsive design.

## ✨ Features

- 🌐 **Bilingual Support**: Seamless switching between English and Arabic with RTL support
- 🎨 **Blue Gradient Theme**: Modern design with customizable blue color gradients
- 📱 **Fully Responsive**: Optimized for all screen sizes
- ⚡ **Fast Performance**: Built with Next.js 16 and App Router
- 🎭 **Smooth Animations**: Engaging transitions and animations
- 🌙 **Dark Mode Ready**: Automatic dark mode support
- ♿ **Accessible**: WCAG compliant components
- 📦 **TypeScript**: Full type safety throughout

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with I18nProvider
│   ├── page.tsx           # Home page with all sections
│   └── globals.css        # Global styles and Tailwind
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── sections/         # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── lib/                   # Utilities and configurations
│   └── i18n/             # Internationalization
│       ├── config.ts
│       ├── translations.ts
│       └── context.tsx
├── content/              # Content files
│   └── projects/         # Project data
├── styles/               # Additional styles
└── tailwind.config.ts    # Tailwind configuration
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the blue gradient theme:

```typescript
colors: {
  primary: { /* Your blue shades */ },
  secondary: { /* Your accent colors */ },
}
```

### Translations

Add or modify translations in `lib/i18n/translations.ts`:

```typescript
export const translations = {
  en: { /* English translations */ },
  ar: { /* Arabic translations */ },
}
```

### Content

Update your information in:
- `components/sections/Hero.tsx` - Hero section content
- `components/sections/About.tsx` - About section
- `components/sections/Projects.tsx` - Project showcase
- `components/sections/Skills.tsx` - Skills and technologies
- `content/projects/` - Project details

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Font**: Inter (Google Fonts)
- **Icons**: SVG icons
- **Deployment**: Vercel (recommended)

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
```

The output will be in the `.next` folder.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue on GitHub.
