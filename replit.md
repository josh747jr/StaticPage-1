# Chat Widget Demo Application

## Overview

This is a full-stack web application built with React and Express.js that demonstrates the integration of a third-party chat widget. The application serves as a simple static webpage with an embedded chat functionality provided by IMI Chat. The frontend is built using modern React with TypeScript, styled with Tailwind CSS and shadcn/ui components, while the backend provides a minimal Express.js server foundation that can be extended with API functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui component library built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build System**: Vite with custom configuration for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Development**: Uses tsx for TypeScript execution in development
- **Production Build**: esbuild for server-side code bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation for users

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (configured but not actively used in current implementation)
- **Schema**: Simple user schema with id, username, and password fields
- **Migrations**: Drizzle Kit for schema migrations management

### Project Structure
- **Monorepo Layout**: Client, server, and shared code in separate directories
- **Shared Types**: Common TypeScript interfaces and schemas in `/shared` directory
- **Component Organization**: UI components organized in `/client/src/components/ui/` following shadcn/ui conventions
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)

### Development Tooling
- **TypeScript**: Strict configuration with path mapping and ES modules
- **Tailwind CSS**: Custom configuration with design system variables
- **PostCSS**: Configured for Tailwind processing
- **Vite Plugins**: React plugin, runtime error overlay, and Replit-specific cartographer plugin

### Key Architectural Decisions

1. **Monorepo Structure**: Chosen to keep related frontend, backend, and shared code in a single repository for easier development and deployment

2. **shadcn/ui Component System**: Provides a comprehensive, accessible, and customizable UI component library that follows modern design patterns

3. **Drizzle ORM**: Selected for type-safe database operations with PostgreSQL, though currently using in-memory storage for simplicity

4. **TanStack Query**: Implements robust client-side caching and server state management with built-in error handling and retry logic

5. **Wouter Routing**: Lightweight alternative to React Router that provides essential routing functionality without unnecessary complexity

6. **TypeScript Throughout**: Ensures type safety across the entire application stack from frontend to backend

## External Dependencies

### Third-Party Services
- **IMI Chat Widget**: External chat service integration with specific widget ID (8AEA56FB-DA17-45B3-A85A-25509D95C276)
- **Neon Database**: PostgreSQL hosting service (@neondatabase/serverless for serverless database connections)

### UI and Styling Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation library
- **date-fns**: Date manipulation and formatting utilities

### Database and ORM
- **Drizzle ORM**: Type-safe ORM for PostgreSQL
- **Drizzle Kit**: Database migration and introspection tools
- **PostgreSQL**: Primary database system (via Neon serverless)

### Replit Integration
- **Replit Vite Plugins**: Development banner and cartographer for Replit environment integration
- **Replit Runtime Error Modal**: Enhanced error reporting in development