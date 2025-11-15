# TMDB Movies

A React application that allows users to explore movies, create custom favorite lists, and discover new content through The Movie Database (TMDB) API.

## Features

- 🎬 Browse popular, top-rated, and now-playing movies
- 🔍 Search movies by title
- ❤️ Save favorite movies to a personalized list
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS and shadcn/ui
- ⚡ Fast and optimized with Vite

## Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **React Router** - Navigation and routing
- **Zustand** - Global state management
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Jest & React Testing Library** - Testing

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm (or npm/yarn)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

4. Get your TMDB API key from [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api) and add it to `.env`:
   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```

5. Start the development server:
   ```bash
   pnpm dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm test` - Run tests
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:coverage` - Run tests with coverage

## Project Structure

```
src/
├── components/       # React components
│   ├── layout/      # Layout components (Navbar, etc.)
│   ├── movies/      # Movie-related components
│   ├── shared/      # Shared/reusable components
│   └── ui/          # shadcn/ui components
├── pages/           # Page components
├── services/         # API services
├── store/           # Zustand stores
├── types/           # TypeScript types
└── lib/             # Utility functions
```

## Features Implementation

### State Management
- Uses Zustand for global state management
- Favorites are persisted to localStorage
- Clean and simple state management pattern

### API Integration
- Axios for HTTP requests
- Centralized API service (`tmdbApi`)
- Error handling and loading states
- Image URL helper functions

### Routing
- React Router for navigation
- Protected routes (if needed)
- 404 error page

### UI/UX
- Responsive design with Tailwind CSS
- Loading states and error messages
- Toast notifications for user feedback
- Accessible components from shadcn/ui

## Testing

Run tests with:
```bash
pnpm test
```

## License

MIT

