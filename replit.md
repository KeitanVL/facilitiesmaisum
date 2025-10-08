# Overview

OPUS CLEAN is a comprehensive cleaning and facilities management system designed for multi-tenant, multi-site operations. It provides web-based administration and mobile applications for managing cleaning schedules, work orders, QR code-based task execution, and public service requests across multiple companies, sites, and zones. The system integrates a modern full-stack architecture with a React frontend, Express.js backend, PostgreSQL database (Drizzle ORM), and a sophisticated QR code system. It also features a complete brand identity for "grupo opus" with a consistent navy blue and slate blue color scheme.

## Replit Environment Setup (October 2, 2025)

The project has been successfully configured for the Replit environment:
- **PostgreSQL Database**: Provisioned and schema pushed using Drizzle ORM
- **Dependencies**: All npm packages installed including @types/cors
- **Vite Configuration**: Updated with host 0.0.0.0, HMR settings for Replit proxy compatibility
- **Workflow**: Configured to run `npm run dev` on port 5000 with webview output
- **Deployment**: Configured for autoscale deployment with build and run scripts
- **Application Status**: Running successfully with login page accessible

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## UI/UX Decisions

The system features a complete brand identity for "grupo opus" with a consistent navy blue (#1e3a8a) and slate blue (#475569) color scheme. The frontend uses shadcn/ui with Radix UI primitives for consistent design and Tailwind CSS for styling. Dashboard elements include gradient card headers and color-coded charts for readability. Improved card layouts and responsive design are implemented across the application.

**Mobile Admin Interface (2025-10)**: Complete redesign with modern, clean aesthetic:
- **Gradient Stats Cards**: Vibrant gradient cards (orange, green, blue, purple) with badge indicators and clear typography
- **Streamlined Navigation**: Removed duplicate menu items (Serviços and Locais moved to Configurações only)
- **Modern Sidebar**: Gradient header (blue to indigo), enhanced user avatar, hover effects on menu items
- **Enhanced Dashboard**: Modern action buttons with gradient backgrounds, improved spacing and shadows
- **Better Card Design**: Clean white cards with subtle shadows, organized sections for Recent Orders and Active Sites
- **Client Selector**: Dropdown at top for OPUS admins to select active client, or fixed badge for customer users
- **Responsive Layout**: Optimized for mobile devices with proper spacing and touch-friendly buttons

**Mobile-Specific Components (October 2025)**: Modern, responsive mobile pages created as separate components:
- **WorkOrdersMobile**: OS list with search, status filters, stats cards (Abertas/Vencidas/Concluídas), refresh button, and detailed cards showing status badges, priority, zone, and scheduled date
- **UsersMobile**: User management with search, role-based stats cards (Admins/Gestores/Operadores), role badges (Admin/Gestor/Supervisor/Operador), and active/inactive status indicators
- **QRCodesMobile**: QR code management with search, type filter (Execução/Atendimento), type-based stats, and action buttons for viewing and downloading QR codes
- **ScheduleMobile**: Cleaning schedule with frequency filter (Diária/Semanal/Mensal), frequency-based stats, activity cards showing zone, time, and active/inactive status
- **ServiceSettingsMobile**: Complete configuration page with 6 functional tabs matching web version:
  - **Tipos**: Full CRUD for service types with name, code, description, and active status
  - **Categorias**: Full CRUD for service categories linked to types
  - **Serviços**: Integration with Services component for service management
  - **Metas**: Full CRUD for dashboard goals with 5 goal types (Eficiência Operacional, SLA Compliance, OS Concluídas, Índice de Qualidade, Performance Mensal)
  - **Sites**: Integration with Sites component for location management
  - **Usuários**: Integration with Users component for user management
  - All tabs fully functional with create, edit, delete operations
  - Mobile-optimized dialogs and forms with comprehensive data-testid attributes
  - Sticky tab navigation with horizontal scroll
- **SettingsMobile**: Settings hub with navigation to different configuration areas
- **ReportsMobile**: Reports dashboard with period filter (Hoje/Semana/Mês/Ano), key metrics cards (Taxa de Conclusão/Tempo Médio/Conformidade SLA/Operadores Ativos), available report types, and export functionality
- All mobile pages feature sticky headers, pull-to-refresh functionality, responsive card layouts, gradient backgrounds, and modern badge systems

**Work Orders Web Page (October 2, 2025)**: Professional table-based layout matching design requirements:
- **Header with Last Update**: Shows "Última atualização: HH:MM" in top right corner with Refresh and Create buttons
- **Search and Filters Section**: Clean card with search bar, status dropdown filter (Todas/Abertas/Vencidas/Concluídas/Canceladas), and date range filter (De/Até) with blue accent icons
- **Modern Stats Cards**: Three gradient cards (blue for Abertas, red for Vencidas, green for Concluídas) with large numbers, icons in rounded squares, and descriptive text
- **Table-Based List**: Professional table with columns: ID, Tipo, Local, Título, Responsável, Prioridade, Status, Data Agendada, Criada em, Ações
- **Badge System**: Color-coded priority (Crítica/Alta/Média/Baixa) and status (Aberta/Concluída/Cancelada) badges
- **Action Buttons**: View (eye icon) and Delete (trash icon) buttons in table rows
- **Comprehensive Data-Testid Coverage**: All interactive elements (buttons, inputs, selects, table rows) and data displays include unique data-testid attributes for automated testing
- **Hover Effects**: Subtle row hover highlighting for better user experience
- All functionality preserved including search, filtering, date range selection, view/delete actions, and modal integration

## Technical Implementations

### Frontend

The client application is built with React and TypeScript. It uses Wouter for routing and TanStack Query for data fetching and state management. Vite is used for development and optimized builds.

### Backend

The server uses Express.js with TypeScript, following RESTful API principles. It employs a layered architecture separating concerns into routes, storage, and database connection management. Drizzle ORM is used for type-safe PostgreSQL queries.

## Feature Specifications

### Multi-Tenancy

The system implements a hierarchical multi-tenancy model with Companies as top-level tenants, containing Sites, which in turn contain Zones. Users have role-based access controls tied to company and site levels.

### QR Code System

Two distinct QR code types are implemented:
-   **Execution QRs**: For internal staff to start scheduled or corrective work orders with checklist completion.
-   **Public QRs**: For end users to submit service requests that generate corrective work orders.

**QR Code Service Selection Flow (October 2, 2025)**: Enhanced to prevent "not found" and creation errors:
- When no pending work orders exist for selected service: Blue-themed "Criar Nova OS Corretiva" button appears
- When pending work orders exist: User can choose between "Executar OS" (existing) or "Criar Nova OS" (new corrective)
- Both flows properly navigate to `/mobile/work-order/:id` with work order details
- Fixed navigation issue where users were stuck after service selection with no action available
- Fixed API endpoint: Mobile QR scanner now uses `/api/customers/:customerId/work-orders` with proper customer context
- Corrected field name from `type` to `orderType` in work order creation payload

### Work Order Management

Work orders can be programmed (from cleaning schedules), internal corrective (from execution QRs), or public corrective (from public QRs). The system tracks status, SLA compliance, priority, and operator assignments with role-based visibility. It includes a commenting system with photo attachments and the ability to reopen work orders. Recent enhancements include scheduled date filters and improved card layouts on the work orders page.

### Authentication and Authorization

Dual authentication is supported: Microsoft SSO (Entra ID) and traditional email/password. 

**Security Hardening (2025-01)**: Complete security audit and hardening implemented:
- **JWT Authentication**: Secure tokens with 24-hour expiration, replacing simple token format
- **Password Security**: Bcrypt with 12 rounds for password hashing
- **Rate Limiting**: Login endpoint limited to 10 attempts per 15 minutes per IP
- **Timing Attack Prevention**: Constant-time password comparison to prevent user enumeration
- **Data Sanitization**: All API endpoints strip password fields from responses using `sanitizeUser()` helper
- **CORS Protection**: Configured to allow only specific origins in production
- **Security Headers**: Helmet.js adds protection against XSS, clickjacking, and other attacks
- **SQL Injection Prevention**: Drizzle ORM with parameterized queries
- **Backwards Compatibility**: Old token format supported for smooth migration

**Custom Role System**: Implemented granular custom roles with permission-based access control. Three system roles are defined:
- **Administrador** (45 permissions): Full system access, manages all entities
- **Cliente** (8 permissions): VIEW-ONLY web access with dashboard_view, workorders_view, workorders_comment, workorders_evaluate, floor_plan_view, heatmap_view, sites_view, reports_view
- **Operador** (4 permissions): Mobile-only access with dashboard_view, workorders_view, workorders_edit, checklists_view - marked with 📱 badge

**Role Assignment System**: Admins can assign custom roles to users via the UI (Configurações > Usuários > Edit user). The system uses `userRoleAssignments` table to link users to custom roles. POST `/api/users/:userId/roles` endpoint creates assignments, DELETE removes them.

**Routing Logic**: The App.tsx uses `usePermissions` hook with `isMobileOnlyUser` function to determine routing. Users with web permissions (sites_view, reports_view, etc.) access the admin web interface. Users with only 4 mobile permissions access the mobile interface. This replaces the old enum-based routing that incorrectly sent Cliente users to mobile area.

### Dashboard

The dashboard provides analytical charts for insights into work orders, including distribution by priority and location, average completion time, and activity by day of the week. Dashboard goals (metas) are integrated with visual indicators and various goal types.

### User Management

Complete CRUD operations are available for users, with client user creation requiring specific `authProvider` and `userType` fields. User edit modal includes custom role selection dropdown that loads available roles and displays current assignment. The UI shows role badges: custom role name or "⚠️ SEM PERFIL" warning if no role assigned. Operador role shows "📱 Acesso Mobile" indicator.

**Client Filtering**: Users with `userType: 'customer_user'` (created in "Configurações > Usuários") are locked to their assigned `customerId`. The sidebar hides the client selector dropdown and displays the client name as read-only. This applies to both Cliente and Operador roles when created as customer users. The ClientProvider automatically uses the user's `customerId` and skips fetching all clients for these users.

## System Design Choices

The project is configured for the Replit cloud environment, with PostgreSQL provisioned and schema pushed, and dependencies installed. The Vite dev server is configured for Replit proxy compatibility.

# External Dependencies

## Database
-   **PostgreSQL**: Primary database.
-   **Neon**: Serverless PostgreSQL hosting.
-   **Drizzle ORM**: Type-safe database operations.

## UI Components
-   **Radix UI**: Accessible primitive components.
-   **shadcn/ui**: Pre-built component library.
-   **Tailwind CSS**: Utility-first styling.

## Development Tools
-   **Vite**: Build tool.
-   **TypeScript**: Type safety.
-   **TanStack Query**: Server state management.

## Security & Authentication
-   **JWT (jsonwebtoken)**: Secure token-based authentication
-   **Helmet**: HTTP security headers
-   **CORS**: Cross-origin resource sharing protection
-   **Express Rate Limit**: Brute force protection
-   **Bcrypt**: Password hashing (12 rounds)
-   **Microsoft Entra ID**: SSO integration