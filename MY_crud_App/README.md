# Cars CRUD App

A React-based CRUD (Create, Read, Update, Delete) application for managing car records. Built with TypeScript, Vite, and Tailwind CSS.

## Features

- Add new cars with details like make, model, year, color, price, fuel type, transmission, features, location, and description
- View all cars in a responsive table
- Edit existing car records
- Delete cars from the list
- Data persistence using localStorage
- Form validation
- Toast notifications for user feedback
- Responsive design with Tailwind CSS

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Toastify

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
