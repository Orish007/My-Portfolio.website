# Overview

This is a modern, minimalist portfolio website built with React and TypeScript for Orish Khan, a Computer Science student and aspiring software developer. The application showcases his professional profile with sections for hero introduction, about me, projects, experience, awards, and contact information. The portfolio features a blue-purple gradient hero background with professional typography and smooth animations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React 18 with TypeScript and follows a component-based architecture:

- **Framework**: React with TypeScript for type safety and better developer experience
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: React Query (TanStack Query) for server state management and local React state for UI state
- **Form Handling**: React Hook Form with Zod for form validation and type-safe form schemas
- **Animations**: Custom CSS animations with Intersection Observer API for scroll-triggered animations

## Backend Architecture

The backend uses Express.js with TypeScript in a minimal API setup:

- **Server Framework**: Express.js with TypeScript for API endpoints
- **Database Layer**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Data Storage**: Dual storage implementation - in-memory storage for development and PostgreSQL for production
- **API Design**: RESTful API endpoints for contact form submissions with proper error handling and validation

## Build System and Development

- **Build Tool**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement with Vite's development server
- **Bundling**: ESBuild for server-side code bundling
- **Type Checking**: TypeScript compiler for static type checking across the entire codebase

## Design System

- **Theme System**: Light/dark mode support with CSS custom properties
- **Typography**: Inter font family with multiple weights (300-700)
- **Color Palette**: Deep black, charcoal, slate gray, and gradient combinations
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

## Performance Optimizations

- **Lazy Loading**: Intersection Observer for scroll-triggered animations
- **Asset Optimization**: WebP image support and optimized font loading
- **Bundle Optimization**: Code splitting and tree shaking through Vite
- **Caching**: React Query for server state caching and background updates

# External Dependencies

## Core Framework Dependencies

- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React
- **react-hook-form**: Form handling with validation
- **@hookform/resolvers**: Zod integration for form validation

## UI and Styling

- **@radix-ui/***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional CSS class utility

## Database and Validation

- **drizzle-orm**: Type-safe SQL ORM for PostgreSQL
- **drizzle-zod**: Zod schema generation from Drizzle schemas
- **@neondatabase/serverless**: PostgreSQL database connection for serverless environments
- **zod**: TypeScript-first schema validation

## Development Tools

- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **tsx**: TypeScript execution engine for development
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

## Icons and Assets

- **lucide-react**: Modern icon library
- **react-icons**: Additional icon sets including social media icons
- **embla-carousel-react**: Carousel/slider component

## Server Dependencies

- **express**: Web framework for Node.js
- **connect-pg-simple**: PostgreSQL session store
- **date-fns**: Date utility library