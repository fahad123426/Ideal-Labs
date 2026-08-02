# IDEAL Labs - Research Lab Website

## Overview

IDEAL Labs is a modern research lab website for the University of Engineering and Technology (UET) Lahore. The application showcases interdisciplinary research in Intelligence, Data, Engineering, Algorithms, and Language (IDEAL). Built as a full-stack web application, it features a responsive frontend with smooth animations and a backend API for handling contact form submissions. The site serves as a digital presence for the lab, highlighting research areas, team members, achievements, and providing collaboration opportunities for students, researchers, and industry partners.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with **React 18** and **TypeScript**, utilizing a component-based architecture with modern hooks and context patterns. The application uses **Vite** as the build tool for fast development and optimized production builds. The UI is styled with **Tailwind CSS** and enhanced with **shadcn/ui** components (Radix UI primitives) for consistent, accessible design patterns. The application implements **Wouter** for client-side routing and **TanStack Query** for server state management and API communication.

### Backend Architecture  
The backend follows an **Express.js** architecture with TypeScript, implementing a RESTful API pattern. The server uses middleware for request logging, JSON parsing, and error handling. Routes are organized in a modular structure with dedicated handlers for contact form submissions and data retrieval. The application uses **Drizzle ORM** for database operations with PostgreSQL as the target database, though it currently implements an in-memory storage pattern for development.

### Data Storage Design
The data layer is designed with **Drizzle ORM** providing type-safe database operations and schema management. Database schemas are defined for users and contact submissions with proper validation using **Zod**. The current implementation includes both database-ready schemas and an in-memory storage fallback for development environments. Database migrations are managed through Drizzle Kit with PostgreSQL as the target database.

### Component Architecture
The frontend implements a modular component structure with reusable UI components, custom hooks for intersection observation and mobile detection, and section-based page layouts. Components use modern React patterns including forwardRef, custom hooks, and context providers. The application features smooth scroll animations, responsive design patterns, and accessibility-compliant interactions.

### Development Workflow
The project uses a monorepo structure with shared schemas between frontend and backend, TypeScript for type safety across the stack, and Vite's development server with HMR for rapid development. The build process includes client-side bundling with Vite and server-side bundling with esbuild for production deployment.

## External Dependencies

### Database & ORM
- **Drizzle ORM** - Type-safe database toolkit with PostgreSQL support
- **@neondatabase/serverless** - Serverless PostgreSQL database driver
- **connect-pg-simple** - PostgreSQL session store for Express

### Frontend Libraries
- **React 18** - Component-based UI library with modern hooks
- **Wouter** - Minimalist client-side routing
- **TanStack Query v5** - Server state management and data fetching
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Radix UI component collection with consistent design system

### UI Components & Icons
- **Radix UI** - Comprehensive set of accessible UI primitives (dialogs, forms, navigation)
- **Lucide React** - Modern icon library
- **class-variance-authority** - Utility for managing CSS class variants
- **Embla Carousel** - Touch-friendly carousel component

### Form Handling & Validation
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Validation resolvers for React Hook Form

### Development Tools
- **Vite** - Fast build tool and development server
- **TypeScript** - Static type checking
- **ESBuild** - JavaScript bundler for production builds
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing

### Utility Libraries
- **date-fns** - Modern JavaScript date utility library
- **clsx & tailwind-merge** - Conditional className utilities
- **nanoid** - Secure URL-friendly unique string generator


Run: npx cross-env NODE_ENV=development npx tsx server/index.ts