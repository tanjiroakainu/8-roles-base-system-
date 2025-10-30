# The Official Publication CMS

A comprehensive Content Management System built with TypeScript, React, and Tailwind CSS featuring role-based access control for publication management.

**Developed by:** Raminder Jangao - Fullstack Developer

## Features

### Role-Based Access Control
- **Super Admin (EIC)**: Full system control, user management, role management
- **Admin**: Managing Editor, Associate External, Associate Internal, Proofreader
- **Sub Admin**: Section Heads for News, Editorial, Literary, Feature, Research, Sports, Layout, Cartoonist, Photojournalist
- **User**: Regular users with read-only access

### Key Features
- 🔐 Secure authentication system
- 👥 User management for super admins
- 🛡️ Role-based permissions and access control
- 📁 File path and button access restrictions
- 📊 Role-specific dashboards
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd tsreact
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Demo Credentials

### Super Admin
- Email: `superadmin@gmail.com`
- Password: `password123`
- Role: EIC (Editor-in-Chief)

### Admin
- Email: `admin@gmail.com`
- Password: `admin123`
- Role: Managing Editor

### Sub Admin
- Email: `subadmin@gmail.com`
- Password: `subadmin123`
- Role: News Section Head

## Project Structure

```
src/
├── components/
│   ├── super-admin/          # Super admin components
│   ├── admin/                 # Admin components
│   ├── sub-admin/            # Sub-admin components
│   ├── user/                 # User components
│   ├── Login.tsx             # Login component
│   ├── Register.tsx          # Registration component
│   ├── ProtectedRoute.tsx    # Route protection
│   └── Layout.tsx            # Main layout
├── contexts/
│   └── AuthContext.tsx       # Authentication context
├── types/
│   └── index.ts              # TypeScript type definitions
├── hooks/                     # Custom React hooks
├── utils/                     # Utility functions
└── App.tsx                   # Main application component
```

## Role Permissions

### Super Admin (EIC)
- Full system access
- User management (create/edit/delete users)
- Role management (assign roles to sub-admins)
- File access control (control which files sub-admins can access)
- System settings
- Dashboard with comprehensive statistics

### Admin Roles
- **Managing Editor**: File management, user monitoring, reports
- **Associate External**: External content management
- **Associate Internal**: Internal content management
- **Proofreader**: Content review and editing

### Sub Admin Roles (Section Heads)
- **News**: News content management
- **Editorial**: Editorial content management
- **Literary**: Literary content management
- **Feature**: Feature article management
- **Research**: Research content management
- **Sports**: Sports content management
- **Layout**: Layout and design management
- **Cartoonist**: Cartoon and illustration management
- **Photojournalist**: Photo and visual content management

### User
- Content viewing
- File downloading
- Basic dashboard with activity overview

## File Access Control

The super admin can control which files and paths each sub-admin can access by:
1. Creating sub-admin accounts with specific roles
2. Assigning permissions during account creation
3. Managing file access through the role management system
4. Restricting button paths and redirections based on assigned permissions

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **State Management**: React Context API

## Deployment

### Deploy to Vercel

This project is configured for easy deployment to Vercel with the included `vercel.json` configuration.

#### Quick Deploy

1. **Install Vercel CLI** (if not already installed)
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy to Vercel**
```bash
vercel
```

4. **Deploy to Production**
```bash
vercel --prod
```

#### Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect the configuration
5. Click "Deploy"

#### Environment Variables (if needed)

If you need to add environment variables:
1. Create a `.env.production` file
2. Add variables with `REACT_APP_` prefix
3. Configure them in Vercel Dashboard under "Environment Variables"

### Build Configuration

The project uses the following build settings:
- **Framework**: Create React App
- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Install Command**: `npm install`

## Development

### Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

### Code Structure

The application follows a modular structure with:
- Separate components for each role
- Centralized authentication context
- Type-safe interfaces and types
- Responsive design patterns
- Clean component architecture

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.