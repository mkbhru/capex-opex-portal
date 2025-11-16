# Capex/Opex Management Portal - Frontend

Next.js frontend for the Capex/Opex Management Portal with user authentication.

## Features

- User Authentication (Login/Logout)
- Admin User Management
- SOP Guidelines Management
- Capex/Opex Expenditure Tracking
- AI TAR Evaluation
- Responsive Design
- Professional Corporate UI

## Tech Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- Context API for State Management
- Lucide React Icons

## Prerequisites

- Node.js 18+ installed
- pnpm installed
- Backend API running on http://localhost:8000

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

The default API URL is `http://localhost:8000`. Update if needed.

### 3. Run the Development Server

```bash
pnpm dev
```

The application will be available at http://localhost:3000

## Default Login Credentials

Make sure the backend is running and seeded with sample data.

**Admin User:**
- Email: `admin@capex.com`
- Password: `admin123`

**Regular User:**
- Email: `john.doe@capex.com`
- Password: `user123`

## Project Structure

```
capex-opex-portal/
├── app/
│   ├── admin/
│   │   └── users/          # Admin user management page
│   ├── ai-tar-evaluation/  # AI TAR Evaluation page
│   ├── expenditure/        # Capex/Opex page
│   ├── login/              # Login page
│   ├── sop-guidelines/     # SOP Guidelines page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── LayoutWrapper.tsx   # Main layout wrapper
│   ├── Navbar.tsx          # Top navigation bar
│   ├── Sidebar.tsx         # Left sidebar navigation
│   └── ProtectedRoute.tsx  # Route protection component
├── contexts/
│   └── AuthContext.tsx     # Authentication context
├── lib/
│   └── api.ts              # API client utilities
└── public/                 # Static assets
```

## Pages

### Public Pages
- `/login` - Login page

### Protected Pages
- `/` - Dashboard (home page)
- `/sop-guidelines` - SOP Guidelines
- `/expenditure` - Capex/Opex Expenditure tracking
- `/ai-tar-evaluation` - AI TAR Evaluation

### Admin Only Pages
- `/admin/users` - User management (Create, Edit, Delete users)

## Features

### Authentication
- JWT-based authentication
- Automatic token refresh
- Protected routes
- Role-based access control (Admin/User)

### User Management (Admin Only)
- View all users
- Create new users
- Edit user details
- Delete users
- Toggle user status (Active/Inactive)
- Assign admin roles

### UI Features
- Responsive design
- Collapsible sidebar
- Professional color scheme
- Smooth animations
- Modal dialogs

## API Integration

The frontend communicates with the FastAPI backend at `http://localhost:8000`.

API endpoints used:
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/users/me` - Get current user
- `GET /api/users/` - List all users (Admin)
- `POST /api/users/` - Create user (Admin)
- `PUT /api/users/{id}` - Update user (Admin)
- `DELETE /api/users/{id}` - Delete user (Admin)

## Development

### Build for Production

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

### Lint Code

```bash
pnpm lint
```

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:8000)
