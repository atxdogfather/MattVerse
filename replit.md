# Matt Peterson's Personal Portfolio Website

## Overview

This is a personal portfolio website for Matt Peterson, a Software Product Development & Operations Executive. The site showcases his professional experience, work history, and includes interactive features like an AI chat interface and job application tracking system. The project is built as a full-stack web application with a React frontend and Express backend, designed to present a professional online presence while providing practical tools for career management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **Styling**: Tailwind CSS with a custom design system based on shadcn/ui components
- **State Management**: TanStack Query for server state management and data fetching
- **UI Components**: Radix UI primitives with custom styling for accessibility and consistency
- **Build Tool**: Vite for fast development and optimized production builds

### Design System
- **Component Library**: shadcn/ui with "new-york" style variant for a professional appearance
- **Theme Support**: Built-in dark/light mode toggle with system preference detection
- **Typography**: Inter font family for headings and body text, JetBrains Mono for code
- **Color Palette**: Professional blue accent colors with neutral grays, supporting both light and dark themes
- **Layout**: Sidebar navigation with responsive mobile support

### Backend Architecture
- **Runtime**: Node.js with Express.js for the web server
- **Language**: TypeScript throughout for consistent type safety
- **Development**: Hot module replacement in development with production-ready build process
- **API Design**: RESTful API structure with `/api` prefix for all backend routes
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema**: Structured tables for profile data, work experiences, content management, and job application tracking
- **Migrations**: Drizzle Kit for database schema migrations and version control

### Database Schema Design
- **Profile Table**: Personal information, contact details, and professional summary
- **Experiences Table**: Work history with company, position, dates, and achievements
- **Content Table**: Blog posts, documents, and presentations with metadata
- **Job Applications Table**: Job hunt tracking with status, dates, and notes
- **Site Content Table**: CMS-managed content sections (hero, quick_actions, cta) with JSONB storage for flexible content structure

### Content Management System (CMS)
The site includes a built-in CMS for managing homepage content without touching code:
- **Hero Section**: Name, badge/title, tagline, bio, contact information (email, phone, LinkedIn)
- **Quick Actions**: Configurable action cards with titles, descriptions, icons, and links
- **Call to Action (CTA)**: Section title, description, primary and secondary button configuration
- **Admin Interface**: Tabbed editing interface in the Settings page under "Site Content Management"
- **API Endpoints**: 
  - GET /api/site-content - All content sections (public)
  - GET /api/site-content/:sectionKey - Specific section (public)
  - PUT /api/site-content/:sectionKey - Update section (admin-only)
  - POST /api/site-content/init - Initialize default content

### Development Workflow
- **Module Resolution**: Path aliases for clean imports (`@/` for client, `@shared/` for shared code)
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Hot Reloading**: Vite development server with fast refresh for React components
- **Asset Management**: Vite handles static assets with optimization for production

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Drizzle ORM**: Type-safe database operations with schema management
- **Connect PG Simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe variant API for component styling

### Development Tools
- **TanStack Query**: Server state management and data fetching with caching
- **React Hook Form**: Form management with validation
- **Zod**: Runtime type validation and schema parsing
- **Date-fns**: Date manipulation and formatting utilities

### Build & Development
- **Vite**: Fast build tool with development server and production optimization
- **ESBuild**: JavaScript/TypeScript bundler for server-side code
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

### Content Management
- **Embla Carousel**: Touch-friendly carousel component for content display
- **CMDK**: Command palette component for enhanced user interaction

### Potential Future Integrations
- **AI Chat Service**: Currently using mock responses, ready for integration with OpenAI or similar
- **Email Service**: For contact forms and notifications
- **Analytics**: Google Analytics or similar for traffic monitoring
- **CDN**: For optimized asset delivery and performance