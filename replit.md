# MilhaRadar PRO

## Overview

MilhaRadar PRO is a B2B SaaS platform designed for Brazilian travel agents. It aggregates flight search across three emission methods (Miles, Consolidator, Cash) into a single search, automatically calculates net profit, discovers executive class opportunities, generates WhatsApp-ready quotes, and provides semi-automated ticket issuance. The platform targets independent travel agents and micro-agencies handling 50-80 VIP clients via WhatsApp.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **Design System**: New York style variant from shadcn/ui with neutral base colors

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful API with `/api` prefix
- **Build**: Custom build script using esbuild for server bundling and Vite for client

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all database table definitions
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Migrations**: Drizzle Kit for database migrations (output to `./migrations`)

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend with API routes
- `shared/` - Shared code between client and server (schemas, types)
- `attached_assets/` - Documentation and static assets

### Key Data Models
- **Users**: Authentication and user management
- **Clients**: CRM functionality for managing travel agent clients
- **Quotations**: Flight quotes with pricing and profit calculations
- **Alerts**: Price monitoring and notification system
- **Agency Settings**: Configuration for markup, fees, and mile costs

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Connection**: pg Pool with Drizzle ORM wrapper

### UI Libraries
- **Radix UI**: Complete primitive set for accessible components
- **Lucide React**: Icon library
- **date-fns**: Date formatting with Portuguese (Brazil) locale support
- **Embla Carousel**: Carousel functionality
- **React Day Picker**: Calendar component
- **cmdk**: Command menu component

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error modal for Replit environment
- **PostCSS/Autoprefixer**: CSS processing pipeline