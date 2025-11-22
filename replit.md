# World Currencies Database

A comprehensive web application for exploring global currencies and countries with detailed information, exchange rates, and search capabilities.

## Architecture

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Shadcn/ui component library

### Backend
- **Server**: Express.js
- **Storage**: In-memory storage (MemStorage) - chosen for dataset size and performance
- **Data Model**: Drizzle ORM schemas for type safety

### Design System
- **Primary Colors**: Blue gradient (#1a3a8f to #2c5aa0)
- **Accent Color**: Gold/Yellow (#ffd166)
- **Typography**: Segoe UI system font stack
- **Components**: Card-based UI with consistent spacing and shadows

## Features

### Pages
1. **Home**: Hero section with search, popular currencies grid, features section
2. **Currencies**: Comprehensive table of 80+ currencies with client-side pagination
3. **Countries**: Grid display of 32 countries with client-side pagination
4. **About**: Mission statement, statistics, and feature highlights

### Functionality
- **Search**: Real-time search across currencies and countries
- **Pagination**: Client-side pagination for optimal performance with small datasets
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Error Handling**: Loading states, error states, and empty states throughout

## Data

### Currencies (80+)
- Country name
- Currency name
- ISO currency code (USD, EUR, etc.)
- Currency symbol ($, €, £, etc.)
- Exchange rate (relative to USD)
- Country flag
- Description (for major currencies)

### Countries (32)
- Country name
- Capital city
- Population
- Area
- Primary currency
- Currency code
- Country flag

## Architecture Decisions

### In-Memory Storage
We use in-memory storage (MemStorage) instead of a persistent database because:
- Dataset is relatively small (80 currencies, 32 countries)
- Data changes infrequently
- Excellent performance characteristics
- Simpler deployment and maintenance
- No database infrastructure required

### Client-Side Pagination
Client-side pagination is intentionally used instead of server-side pagination because:
- Dataset fits comfortably in memory (~100 records total)
- Single API call loads all data, then pagination happens instantly
- Better user experience with instant page transitions
- Reduced server load and network requests
- Simpler implementation without sacrificing performance

For larger datasets (1000+ records), server-side pagination would be recommended.

### Type Safety
- Drizzle ORM schemas define the data model
- TypeScript types inferred from schemas
- Shared types between frontend and backend
- Runtime validation with Zod schemas

## Development

### Running the Application
```bash
npm run dev
```

The application runs on port 5000 with:
- Express backend serving API routes
- Vite frontend with HMR (Hot Module Replacement)
- Single-port configuration for simplified deployment

### API Endpoints
- `GET /api/currencies` - Get all currencies
- `GET /api/currencies?search=query` - Search currencies
- `GET /api/countries` - Get all countries
- `GET /api/countries?search=query` - Search countries

## Testing
All interactive elements include `data-testid` attributes for automated testing following the pattern:
- Interactive: `{action}-{target}` (e.g., `button-search`, `input-email`)
- Display: `{type}-{content}` (e.g., `text-username`, `img-flag`)
- Dynamic: `{type}-{description}-{id}` (e.g., `card-currency-USD`)

## Recent Changes

### November 22, 2025
- Initial implementation with all core features
- 80+ currencies and 32 countries data
- Search functionality across all pages
- Client-side pagination for optimal performance
- Responsive design with Tailwind CSS
- Professional blue gradient theme
- Complete error handling and loading states
