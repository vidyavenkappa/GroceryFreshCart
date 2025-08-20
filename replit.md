# Grocery List Management Application

## Overview

This is a modern full-stack grocery list management application built with React, Express, and TypeScript. The application allows users to create, manage, and track grocery items with features like categorization, shopping frequency tracking, and purchase status management. It provides a clean, intuitive interface for organizing grocery shopping with support for different categories, shops, and purchase frequencies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent, accessible design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API
- **Language**: TypeScript for type safety across the entire stack
- **Data Storage**: In-memory storage with interface abstraction for future database integration
- **API Design**: RESTful endpoints with proper HTTP status codes and JSON responses
- **Validation**: Zod schemas for runtime type validation and data integrity

### Database Design
- **Current**: In-memory storage using Map data structure for development
- **Schema**: Drizzle ORM schema definitions ready for PostgreSQL integration
- **Structure**: Single `grocery_items` table with fields for name, category, shop, frequency, purchase status, and timestamps

### Authentication and Authorization
- **Current State**: No authentication implemented (development phase)
- **Future Ready**: Session management dependencies (connect-pg-simple) already included for PostgreSQL-backed sessions

### Component Organization
- **Shared Schema**: Common TypeScript types and Zod validation schemas in `/shared` directory
- **UI Components**: Reusable components in `/client/src/components/ui` following shadcn/ui patterns
- **Feature Components**: Application-specific components like `AddItemModal`, `CategoryCard`, and `GroceryItem`
- **Pages**: Route-level components in `/client/src/pages`

### Data Flow
- **Client-Server Communication**: HTTP requests using fetch API with custom query functions
- **Error Handling**: Centralized error handling with toast notifications for user feedback
- **Optimistic Updates**: TanStack Query for optimistic UI updates and automatic cache invalidation
- **Form Management**: React Hook Form with Zod resolvers for form validation

### Development Features
- **Hot Reload**: Vite development server with HMR for fast iteration
- **Type Safety**: End-to-end TypeScript coverage with shared types between client and server
- **Code Quality**: ESM modules, strict TypeScript configuration, and consistent file organization

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router for client-side navigation
- **express**: Web application framework for Node.js backend

### Database and ORM
- **drizzle-orm**: Type-safe database ORM with PostgreSQL support
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx**: Utility for constructing className strings conditionally

### Form Handling
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library

### Development Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

### Additional Features
- **date-fns**: Modern JavaScript date utility library
- **lucide-react**: Beautiful and consistent icon library
- **cmdk**: Command palette component for enhanced UX
- **embla-carousel-react**: Carousel component for UI interactions