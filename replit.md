# Fleet Management System

## Overview

Flynet Fleet Management is a comprehensive web application designed for managing fleet operations including vehicles, drivers, maintenance schedules, trips, and fuel analytics. The system provides real-time tracking and data visualization for transportation operations with a focus on operational efficiency and data-driven decision making.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component System**: 
- **Design System**: Material Design 3 principles adapted through shadcn/ui components
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS with custom design tokens defined in CSS variables
- **Theme System**: Light/dark mode support with persistent user preferences stored in localStorage

**Rationale**: Material Design 3 was chosen for this data-intensive application because it provides clear hierarchy, standardized patterns, and efficient information presentation suitable for fleet management tasks. The component-based architecture allows for reusable UI elements while maintaining consistency.

**Typography Strategy**: 
- Primary font: Roboto (Google Fonts) for general UI
- Monospace font: Roboto Mono for technical data (VINs, license plates, numerical values)
- Consistent type scale using Tailwind's text utilities

**Routing**: wouter library for client-side routing with the following main routes:
- `/` - Dashboard with fleet overview and metrics
- `/vehicles` - Vehicle management and listing
- `/drivers` - Driver management and assignment
- `/maintenance` - Maintenance scheduling and tracking
- `/trips` - Trip logging and history
- `/fuel` - Fuel consumption analytics

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API pattern with the following structure:
- GET `/api/{resource}` - List all records
- GET `/api/{resource}/:id` - Get single record
- POST `/api/{resource}` - Create new record
- PATCH `/api/{resource}/:id` - Update existing record
- DELETE `/api/{resource}/:id` - Delete record

Resources include: vehicles, drivers, maintenance, trips, fuel records.

**Data Validation**: Zod schemas (defined in `shared/schema.ts`) ensure type safety across client and server, with validation happening on both ends:
- Insert schemas for creating new records
- Partial schemas for update operations
- Schema-to-TypeScript inference for type safety

**Development Features**:
- Hot module replacement via Vite middleware in development
- Custom logging middleware for API request tracking
- Error handling with appropriate HTTP status codes

### State Management

**Data Fetching**: TanStack Query (React Query) with the following configuration:
- Custom query client with infinite stale time
- Disabled automatic refetching (manual control preferred)
- Centralized API request functions in `lib/queryClient.ts`
- Optimistic updates and cache invalidation on mutations

**Form State**: React Hook Form with Zod resolver for:
- Type-safe form validation
- Declarative form schemas
- Automatic error handling and display

**UI State**: React's built-in useState and useContext for:
- Modal/dialog visibility
- Sidebar toggle state
- Theme preferences
- Search/filter states

### Data Storage

**Database**: PostgreSQL (configured via Drizzle ORM)

**ORM**: Drizzle ORM chosen for:
- Type-safe database queries
- SQL-like query syntax
- Automatic TypeScript type inference from schema
- Migration support via drizzle-kit

**Connection**: Neon serverless PostgreSQL driver (`@neondatabase/serverless`) for:
- Serverless-compatible connection pooling
- Automatic connection management
- Edge runtime compatibility

**Schema Design**:
- `vehicles` - Fleet vehicle records with status tracking
- `drivers` - Driver information and license management
- `maintenance_records` - Scheduled and completed maintenance
- `trips` - Trip logs with driver and vehicle assignments
- `fuel_records` - Fuel consumption and cost tracking

All tables use UUID primary keys generated via `gen_random_uuid()` for distributed-system compatibility.

### Build and Deployment

**Build Process**:
- Client: Vite builds React application to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js`
- TypeScript compilation check via `tsc --noEmit`

**Development Scripts**:
- `npm run dev` - Start development server with HMR
- `npm run build` - Production build
- `npm run start` - Run production build
- `npm run db:push` - Push schema changes to database

**Production Configuration**: 
- Server serves static built files from `dist/public`
- Environment-based configuration (NODE_ENV)
- Database URL required via environment variable

## External Dependencies

### Core Framework Dependencies
- **React** (^18.3.1) - UI framework
- **Express** (^4.21.2) - Backend server
- **TypeScript** (^5.7.2) - Type safety
- **Vite** (^6.0.3) - Build tool and dev server

### Database and ORM
- **Drizzle ORM** (^0.39.1) - Type-safe database queries
- **@neondatabase/serverless** (^0.10.4) - PostgreSQL serverless driver
- **drizzle-kit** (^0.30.1) - Database migrations
- **drizzle-zod** (^0.7.0) - Schema validation integration

### UI Component Libraries
- **@radix-ui/react-*** - Accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** - Pre-built component patterns using Radix UI
- **lucide-react** (^0.469.0) - Icon library
- **tailwindcss** (^3.4.17) - Utility-first CSS framework

### Form and Validation
- **react-hook-form** (^7.54.2) - Form state management
- **zod** (^3.24.1) - Schema validation
- **@hookform/resolvers** (^3.10.0) - Form validation integration

### State Management
- **@tanstack/react-query** (^5.60.5) - Server state management and caching

### Routing
- **wouter** (^3.5.2) - Lightweight client-side routing

### Styling Utilities
- **clsx** (^2.1.1) - Conditional class names
- **tailwind-merge** (^2.5.5) - Tailwind class merging
- **class-variance-authority** (^0.7.1) - Component variant management

### Date Handling
- **date-fns** (^3.6.0) - Date formatting and manipulation

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development enhancements
- **tsx** (^4.19.2) - TypeScript execution for development
- **esbuild** (^0.24.2) - Production server bundling

### Typography
- **Google Fonts** - Roboto and Roboto Mono font families loaded via CDN