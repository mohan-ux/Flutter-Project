# AgriNext - Next-Generation Agritech Platform

## Overview

AgriNext is a comprehensive web-based agricultural technology platform designed to help farmers manage their crops, monitor weather conditions, and access agricultural marketplaces. The application provides real-time crop health monitoring, weather tracking, and an integrated marketplace for agricultural supplies and equipment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible and customizable components
- **Styling**: Tailwind CSS with custom design tokens and agricultural-themed color palette (greens, oranges, earth tones)
- **State Management**: TanStack Query (React Query) for server state management with built-in caching and synchronization
- **Form Handling**: React Hook Form with Zod validation for robust form management

### Backend Architecture  
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API with structured route handling
- **Authentication**: bcrypt for password hashing with session-based authentication
- **Data Layer**: Drizzle ORM for type-safe database operations and schema management
- **Error Handling**: Centralized error handling middleware with structured error responses

### Database Design
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Schema Structure**: 
  - Users table for farmer profiles and authentication
  - Crops table for crop management with health metrics and growth tracking
  - Marketplace items table for agricultural supplies catalog
  - Orders table for purchase history and transaction management
  - Activities table for user action logging
  - Weather table for location-based weather data storage

### Development Setup
- **Build Tool**: Vite for fast development and optimized production builds
- **Development Environment**: Hot module replacement and error overlay for improved developer experience
- **Type System**: Shared TypeScript schemas between frontend and backend using Zod for runtime validation
- **Code Organization**: Monorepo structure with shared schemas and utilities

### UI/UX Design Decisions
- **Design System**: Agricultural theme with earth-tone color palette emphasizing usability for farmers
- **Responsive Design**: Mobile-first approach with progressive enhancement for larger screens
- **Component Architecture**: Modular component system with reusable UI elements
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance and keyboard navigation

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL client for database connectivity
- **@tanstack/react-query**: Server state management and data fetching with caching
- **@radix-ui/***: Accessible UI component primitives (dialogs, dropdowns, form controls)
- **wouter**: Lightweight React routing library

### Development and Build Tools
- **vite**: Modern build tool and development server
- **drizzle-orm**: Type-safe ORM for PostgreSQL with schema generation
- **drizzle-kit**: Database migration and schema management tool
- **tailwindcss**: Utility-first CSS framework for styling
- **typescript**: Static type checking for JavaScript

### Authentication and Security
- **bcrypt**: Password hashing and comparison utilities
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Validation and Data Processing
- **zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Form validation resolver for React Hook Form integration

### Deployment Infrastructure
- **Docker**: Containerization support with multi-stage builds
- **Express.js**: Web server framework with middleware support for API routing
- **PostgreSQL**: Production database with connection pooling and optimization