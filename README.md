# Ammar Khan Portfolio

A modern, clean portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, minimalist design without gradients
- 📱 Fully responsive layout
- 🌓 Dark mode support
- ⚡ Fast performance with Next.js 14
- 🎯 TypeScript for type safety
- 💅 Styled with Tailwind CSS

## Getting Started

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build

Build the application for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout component
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navigation.tsx   # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Experience.tsx   # Experience section
│   ├── Skills.tsx       # Skills section
│   └── Contact.tsx      # Contact section
└── public/              # Static assets
```

## Customization

### Update Personal Information

- Edit the components in the `components/` directory to update content
- Replace the resume PDF in `public/` directory
- Update the profile image in `public/` directory

### Styling

The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Global styles in `app/globals.css`

## Technologies Used

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

## License

This project is open source and available under the MIT License.
