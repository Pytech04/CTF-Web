# CTF Security Challenge Application

## Overview

This is an educational CTF (Capture The Flag) security challenge application designed to teach developers about client-side authentication vulnerabilities. The application demonstrates why client-side validation alone is insecure by creating a deliberately vulnerable login system where authentication logic runs entirely in the browser. Users learn security concepts by exploiting the intentional weakness to capture a flag.

The application serves as a beginner-friendly learning tool with clear instructions, a vulnerable login page, and a success page that reveals the flag upon successful bypass.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React with TypeScript using Vite as the build tool and development server.

**Rationale:** React provides a component-based architecture ideal for creating interactive educational experiences. TypeScript adds type safety to catch errors early. Vite offers fast hot module replacement for rapid development iteration.

**UI Component System:** Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling.

**Rationale:** Shadcn/ui provides accessible, customizable components following Material Design principles. The "new-york" style variant creates a professional, security-focused aesthetic appropriate for a technical challenge. Radix UI ensures accessibility while Tailwind enables rapid styling without context switching.

**Design System:** Material Design principles with a security/technical aesthetic using carefully defined typography, spacing, and layout systems.

**Rationale:** Professional appearance maintains credibility as an educational security tool while remaining approachable for beginners. Consistent spacing primitives (4, 6, 8, 12 Tailwind units) and typography hierarchy improve readability and user experience.

**Routing:** Wouter for client-side routing.

**Rationale:** Lightweight alternative to React Router, sufficient for the simple three-page application structure (instructions, login, success).

**State Management:** TanStack Query (React Query) for server state.

**Rationale:** Provides caching, background updates, and error handling for API requests. Though this application currently has minimal server interaction (by design for the security challenge), the infrastructure supports future expansion.

### Backend Architecture

**Server Framework:** Express.js with TypeScript running on Node.js.

**Rationale:** Express provides a minimal, flexible foundation for API routes. TypeScript consistency across frontend and backend improves developer experience and code maintainability.

**Development vs Production Separation:** Separate entry points (`index-dev.ts` and `index-prod.ts`) handle different serving strategies.

**Development Mode:** Vite dev server with middleware integration provides hot module replacement and on-demand compilation.

**Production Mode:** Pre-built static assets served from the `dist/public` directory with fallback to `index.html` for client-side routing.

**Rationale:** Development mode optimizes for developer experience with instant feedback. Production mode serves optimized, bundled assets for performance.

**Data Storage:** In-memory storage implementation using JavaScript Maps.

**Rationale:** The CTF challenge is educational and ephemeral - no persistent data is required. In-memory storage avoids database complexity while providing a clean interface (`IStorage`) that could be swapped for persistent storage if needed.

**API Structure:** RESTful endpoints (to be implemented) under `/api` prefix.

**Rationale:** Clear separation between API routes and static asset serving. Standardized REST conventions make the API predictable and easy to extend.

### Data Storage Solutions

**Current Implementation:** Memory-based storage using the `MemStorage` class implementing the `IStorage` interface.

**Interface Design:** Abstract `IStorage` interface defines CRUD operations (getUser, getUserByUsername, createUser).

**Rationale:** Interface abstraction allows storage implementation to be swapped without changing business logic. The application is configured for PostgreSQL (via Drizzle ORM) but doesn't currently require it, making the architecture flexible for future enhancements.

**Schema Definition:** Shared schema types defined in TypeScript (Zod validation schemas for runtime type checking).

**Rationale:** Shared types between frontend and backend ensure consistency. Zod schemas provide both TypeScript types and runtime validation from a single source of truth.

### Authentication and Authorization

**Authentication Strategy:** Client-side only validation (intentionally insecure for educational purposes).

**Rationale:** The entire point of this CTF challenge is to demonstrate why client-side authentication is dangerous. The `validateCredentials` function runs in the browser, making credentials visible in client code and easily bypassable. This teaches users that security logic must run server-side.

**No Session Management:** Application doesn't implement server-side sessions or JWT tokens.

**Rationale:** Adding real authentication would defeat the educational purpose. The vulnerability is the lesson.

**Flag Storage:** Hard-coded in the success page component.

**Rationale:** For this beginner challenge, the flag is easily discoverable once authentication is bypassed. More advanced challenges could hide it better, but simplicity serves the educational goal.

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives (accordion, dialog, dropdown, toast, etc.) - Accessible, unstyled components
- Tailwind CSS - Utility-first CSS framework
- Shadcn/ui - Pre-built component system combining Radix + Tailwind
- Lucide React - Icon library

**Form Handling:**
- React Hook Form - Form state management
- Hookform/resolvers - Validation integration
- Zod - Schema validation

**Data Fetching:**
- TanStack Query - Async state management and caching

**Routing:**
- Wouter - Lightweight client-side routing

**Database (configured but not actively used):**
- Drizzle ORM - Type-safe PostgreSQL ORM
- Drizzle Kit - Schema migrations
- @neondatabase/serverless - Neon Postgres client

**Rationale:** Drizzle is configured for future expansion but the current challenge doesn't require persistent storage. The infrastructure is ready if the application evolves to track user progress, leaderboards, or multiple challenges.

**Development Tools:**
- Vite - Build tool and dev server
- TypeScript - Type safety
- ESBuild - Production bundler for server code
- TSX - TypeScript execution for development

**Replit-specific Integrations:**
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Replit IDE integration
- @replit/vite-plugin-dev-banner - Development environment indicator

**Styling:**
- PostCSS with Tailwind CSS and Autoprefixer

**Build Strategy:**
- Client: Vite bundles React app to `dist/public`
- Server: ESBuild bundles Express server to `dist/index.js`
- Single production command runs the bundled server serving pre-built client assets