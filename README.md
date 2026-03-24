# Task Management & AI Planning Application

A modern, feature-rich task management application with AI-powered planning capabilities built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Task Management**: Create, edit, delete, and organize tasks with priority levels and due dates
- **Dashboard**: Overview of tasks with statistics and progress tracking
- **AI Planner**: Intelligent task planning and scheduling assistance
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices

### Technical Features
- **Modern Tech Stack**: React 18, TypeScript, Vite for fast development
- **Beautiful UI**: Built with shadcn/ui components and Tailwind CSS
- **State Management**: Zustand for efficient state management
- **Data Fetching**: React Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Database**: Supabase integration for data persistence
- **Testing**: Vitest for unit tests, Playwright for E2E testing

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript 5.8.3** - Type safety
- **Vite 5.4.19** - Build tool and dev server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **shadcn/ui** - Component library built on Radix UI

### State & Data Management
- **Zustand 5.0.12** - State management
- **React Query 5.83.0** - Server state management
- **React Hook Form 7.61.1** - Form handling
- **Zod 3.25.76** - Schema validation

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL
- **React Router 6.30.1** - Client-side routing

### Development & Testing
- **ESLint 9.32.0** - Code linting
- **Vitest 3.2.4** - Unit testing
- **Playwright 1.57.0** - End-to-end testing
- **Testing Library** - React testing utilities

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd developers-arena-task-5
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Add your Supabase credentials to .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   ├── AppSidebar.tsx # Main navigation sidebar
│   ├── TaskList.tsx   # Task list component
│   ├── TaskDetail.tsx # Task detail view
│   ├── TaskForm.tsx   # Task creation/editing form
│   ├── DashboardView.tsx # Dashboard overview
│   └── AIPlannerView.tsx # AI planning interface
├── pages/              # Route components
│   ├── Index.tsx      # Main application page
│   └── NotFound.tsx   # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configurations
├── store/              # Zustand stores
├── types/              # TypeScript type definitions
└── test/               # Test files
```

## 🔧 Configuration

### Environment Variables
The application requires the following environment variables:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Your Supabase publishable key
- `VITE_SUPABASE_PROJECT_ID` - Your Supabase project ID

### Database Setup
1. Create a new Supabase project
2. Set up the required tables (schema will be provided)
3. Configure Row Level Security (RLS) policies
4. Add your Supabase credentials to the `.env` file

## 🎨 UI Components

The application uses shadcn/ui components for a consistent and accessible design system:
- Accordion, Alert Dialog, Avatar, Checkbox
- Dialog, Dropdown Menu, Label, Select
- Tabs, Toast, Tooltip, and many more

## 🧪 Testing

### Unit Tests
```bash
npm run test          # Run all tests once
npm run test:watch    # Run tests in watch mode
```

### E2E Tests
```bash
npx playwright test   # Run Playwright tests
npx playwright ui     # Open Playwright test runner
```

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interactions
- Optimized performance for all devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev)
- UI components by [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Backend powered by [Supabase](https://supabase.com/)