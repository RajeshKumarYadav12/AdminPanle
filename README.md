# Admin Panel Application - Code Challenge Submission

## Project Overview

**Admin Panel** is a comprehensive full-stack web application built with **Angular 17.3+** and **Node.js/TypeScript** that implements a complete user authentication and management system with role-based access control. This application serves as a code challenge submission for the **Software Engineer - Intern** position at **NSQTech Private Limited**, demonstrating modern web development practices, clean code architecture, and professional UI/UX design.

The application showcases advanced Angular framework features, RESTful API design with Node.js/Express, secure JWT-based authentication, asynchronous processing with simulated delays, and responsive UI components using Angular Material.

## Code Challenge Requirements & Implementation

This application fulfills all requirements from the NSQTech Code Challenge (Deadline: May 29, 2026):

✅ **Build an application in Angular 12+ with Node.js/TypeScript** - Uses Angular 17.3.12 and Express.js with TypeScript 5.3  
✅ **Login page with User ID, Password, and Role** - Implemented with email/password fields and role selection  
✅ **Dummy API with persistent storage** - MongoDB storage with Mongoose ORM  
✅ **User details display on logged-in page** - Dashboard shows user profile and records table  
✅ **API call to get list of records for user** - Records displayed in table format with pagination  
✅ **Admin user management** - Full CRUD operations for user management with role-based access  
✅ **API delay mechanism** - Configurable delays (1000-1200ms) to simulate real async processing  
✅ **Asynchronous processing showcase** - Loading spinners and skeleton loaders during async operations  
✅ **Modular code architecture** - Feature modules (Auth, Dashboard, Admin) with shared services  
✅ **Creative design with clean architecture** - Modern gradient UI with responsive design and professional layouts

## 🎯 Features## 🎯 Features

### Authentication & Authorization

- ✅ JWT-based authentication with secure token management
- ✅ Role-based access control (General User & Admin roles)
- ✅ Secure login page with email and password validation
- ✅ HTTP interceptor for automatic JWT token attachment to requests
- ✅ Route guards for protecting authenticated and admin-only pages
- ✅ Password hashing using bcryptjs for enhanced security
- ✅ Session persistence across page refreshes

### Dashboard (General User)

- ✅ Personalized welcome message with user greeting
- ✅ Comprehensive user profile information display (name, email, role, status)
- ✅ Records table with pagination (5 records per page)
- ✅ Responsive design optimized for mobile, tablet, and desktop
- ✅ Loading skeleton placeholders during async data fetching
- ✅ Search functionality to filter records

### Admin Panel

- ✅ Complete user management system (Create, Read, Update, Delete)
- ✅ User role assignment (Admin or General User)
- ✅ User activation and deactivation controls
- ✅ Admin dashboard with statistics (total users, admins, active users)
- ✅ Advanced pagination for user listing
- ✅ Modal forms for user creation and editing
- ✅ Confirmation dialogs for destructive actions (delete operations)

### API Features

- ✅ Async delay mechanism (1000-1200ms) simulating real API processing
- ✅ Loading spinners and skeleton loaders for visual feedback
- ✅ Comprehensive toast notifications (success, error, warning, info)
- ✅ Input validation on both client and server side
- ✅ Error handling with user-friendly messages
- ✅ RESTful API design following best practices

### UI/UX Excellence

- ✅ Professional dark gradient design with modern aesthetics
- ✅ Fully responsive layout (mobile, tablet, desktop)
- ✅ Dynamic navigation sidebar with role-based menu items
- ✅ User profile dropdown menu with logout option
- ✅ Smooth animations and transitions
- ✅ Color-coded status badges and indicators
- ✅ Angular Material components for consistent design

## 💻 Technology Stack

### Frontend

- **Framework**: Angular 17.3.12 - Latest Angular framework
- **Language**: TypeScript 5.4.5 - Typed JavaScript for robust code
- **UI Library**: Angular Material 17.3.10 - Professional UI components
- **HTTP**: Angular HttpClient - RESTful API communication
- **Routing**: Angular Router - SPA navigation with route guards
- **Forms**: Reactive Forms - Advanced form handling and validation
- **State**: RxJS 7.8.1 - Reactive programming with Observables
- **Charts**: ng2-charts & Chart.js - Data visualization
- **Notifications**: ngx-toastr 18.0.0 - Toast message system

### Backend

- **Runtime**: Node.js with TypeScript 5.3.2
- **Framework**: Express.js 4.18.2 - Lightweight web server
- **Database**: MongoDB with Mongoose 8.0.0 - NoSQL data persistence
- **Authentication**: JWT (jsonwebtoken 9.0.2) - Secure token-based auth
- **Security**: bcryptjs 2.4.3 - Password hashing
- **Validation**: express-validator 7.0.0 - Input validation
- **CORS**: cors 2.8.5 - Cross-Origin Resource Sharing

## 🏗️ Comprehensive Project Structure## 🏗️ Comprehensive Project Structure

### Frontend Directory (Angular 17)

```
frontend/
├── src/
│   ├── index.html                    # Main HTML entry point
│   ├── main.ts                       # Angular bootstrap file
│   ├── styles.scss                   # Global application styles
│   ├── polyfills.ts                  # Browser compatibility
│   └── app/
│       ├── app.module.ts             # Root application module
│       ├── app-routing.module.ts     # Global routing configuration
│       ├── app.component.ts          # Root component
│       │
│       ├── auth/                     # Authentication Feature Module
│       │   ├── auth-routing.module.ts
│       │   ├── auth.module.ts
│       │   └── login/
│       │       ├── login.component.ts
│       │       ├── login.component.html
│       │       └── login.component.scss
│       │
│       ├── dashboard/                # User Dashboard Feature Module
│       │   ├── dashboard-routing.module.ts
│       │   ├── dashboard.module.ts
│       │   ├── dashboard.component.ts
│       │   ├── dashboard.component.html
│       │   └── dashboard.component.scss
│       │
│       ├── admin/                    # Admin Panel Feature Module
│       │   ├── admin-routing.module.ts
│       │   ├── admin.module.ts
│       │   ├── admin.component.ts
│       │   ├── admin.component.html
│       │   └── admin.component.scss
│       │
│       ├── shared/                   # Shared Components & Services
│       │   ├── shared.module.ts
│       │   ├── navbar/
│       │   │   ├── navbar.component.ts
│       │   │   ├── navbar.component.html
│       │   │   └── navbar.component.scss
│       │   └── toast/
│       │       ├── toast.component.ts
│       │       ├── toast.component.html
│       │       └── toast.component.scss
│       │
│       ├── guards/                   # Route Protection Guards
│       │   ├── auth.guard.ts         # Verify user is authenticated
│       │   └── admin.guard.ts        # Verify user is admin
│       │
│       ├── interceptors/             # HTTP Interceptors
│       │   └── auth.interceptor.ts   # JWT token attachment
│       │
│       ├── services/                 # Application Services
│       │   ├── auth.service.ts       # Authentication service
│       │   ├── user.service.ts       # User management service
│       │   └── toast.service.ts      # Toast notification service
│       │
│       └── models/                   # TypeScript Interfaces
│           ├── user.model.ts
│           └── record.model.ts
│
├── environments/
│   ├── environment.ts                # Development environment config
│   └── environment.prod.ts           # Production environment config
│
├── angular.json                      # Angular CLI configuration
├── package.json                      # Dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # Frontend documentation
```

### Backend Directory (Node.js/Express)

```
backend/
├── src/
│   ├── index.ts                      # Express server initialization
│   ├── seed.ts                       # Database seeding script
│   │
│   ├── config/
│   │   └── database.ts               # MongoDB connection setup
│   │
│   ├── models/
│   │   ├── User.ts                   # User schema & interface
│   │   └── Record.ts                 # Record schema & interface
│   │
│   ├── controllers/
│   │   ├── authController.ts         # Authentication logic
│   │   └── userController.ts         # User management logic
│   │
│   ├── routes/
│   │   ├── authRoutes.ts             # Auth endpoints (/api/auth)
│   │   └── userRoutes.ts             # User endpoints (/api/users)
│   │
│   └── middleware/
│       ├── auth.ts                   # JWT verification middleware
│       └── admin.ts                  # Admin role verification
│
├── dist/                             # Compiled JavaScript (build output)
├── package.json                      # Dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
├── .env                              # Environment variables
└── README.md                         # Backend documentation
```

## 🚀 Installation & Setup Instructions

### System Requirements

- Node.js v16 or higher
- npm or yarn package manager
- MongoDB (local instance or MongoDB Atlas cloud)
- Angular CLI (optional, for frontend development)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Backend Configuration

#### Step 1: Navigate to Backend Directory

```bash
cd backend
```

#### Step 2: Install Dependencies

```bash
npm install
```

#### Step 3: Configure Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admin-panel
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**For MongoDB Atlas Cloud:**

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/admin-panel
```

#### Step 4: Seed the Database (Optional)

To populate the database with demo data:

```bash
npm run seed
```

#### Step 5: Start the Backend Server

**Development Mode:**

```bash
npm run dev
```

**Production Mode:**

```bash
npm run build && npm start
```

Backend will be available at `http://localhost:5000`

### Frontend Configuration

#### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

#### Step 2: Install Dependencies

```bash
npm install
```

#### Step 3: Configure API Endpoint (Optional)

Update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: "http://localhost:5000/api", // Change if backend runs on different port
};
```

#### Step 4: Start the Development Server

```bash
npm start
```

Frontend will be available at `http://localhost:4200` (automatically opens in browser)

## 🧪 Testing the Application

### Demo Credentials for Testing

**Admin Account:**

```
Email: admin@example.com
Password: admin123
Role: Admin
```

**General User Account:**

```
Email: user@example.com
Password: user123
Role: General User
```

### Testing Workflow

1. **Login Page Testing:**
   - Navigate to `http://localhost:4200/auth/login`
   - Enter credentials and observe 1-second async delay with loading spinner
   - Verify toast notification on successful login

2. **Dashboard Testing (General User):**
   - After login, view user profile information
   - Observe records table with 1.2-second loading skeleton delay
   - Test search and pagination features
   - Verify role-based access restrictions

3. **Admin Panel Testing:**
   - Login as admin and navigate to `/admin`
   - Test user creation (POST endpoint)
   - Test user editing (PUT endpoint)
   - Test user deletion (DELETE endpoint)
   - Verify user statistics dashboard

4. **Authentication & Authorization Testing:**
   - Try accessing protected routes without login
   - Verify route guards redirect to login page
   - Verify admin-only routes deny general user access
   - Check JWT token in browser Network tab

## 📊 API Endpoints Documentation

### Authentication Endpoints

| Method | Endpoint             | Description                      | Protected |
| ------ | -------------------- | -------------------------------- | --------- |
| POST   | `/api/auth/register` | Register new user                | No        |
| POST   | `/api/auth/login`    | User login with email & password | No        |
| GET    | `/api/auth/me`       | Get current logged-in user       | Yes       |

### User Management Endpoints

| Method | Endpoint             | Description                   | Protected | Admin Only |
| ------ | -------------------- | ----------------------------- | --------- | ---------- |
| GET    | `/api/users`         | Get all users with pagination | Yes       | Yes        |
| GET    | `/api/users/:id`     | Get specific user by ID       | Yes       | No         |
| POST   | `/api/users`         | Create new user               | Yes       | Yes        |
| PUT    | `/api/users/:id`     | Update user details           | Yes       | Yes        |
| DELETE | `/api/users/:id`     | Delete user from system       | Yes       | Yes        |
| GET    | `/api/users/records` | Get user's records            | Yes       | No         |

## 🔐 Security Implementation

- ✅ **JWT Authentication** - Secure token-based authentication system
- ✅ **Password Hashing** - bcryptjs for secure password storage
- ✅ **Route Guards** - AuthGuard and AdminGuard for route protection
- ✅ **HTTP Interceptors** - Automatic JWT injection in request headers
- ✅ **CORS** - Configured for secure cross-origin requests
- ✅ **Input Validation** - Both client-side (Angular) and server-side (Express)
- ✅ **Error Handling** - Comprehensive error messages without exposing sensitive data

## 🎓 Code Architecture Highlights

### Modular Design Pattern

- **Feature Modules**: Auth, Dashboard, and Admin are separate feature modules
- **Shared Module**: Common components and services
- **Lazy Loading**: Routes configured for lazy-loaded modules
- **Single Responsibility**: Each service handles one domain

### Service-Oriented Architecture

```
AuthService        → Handles login/register/logout
UserService        → Manages user API calls
ToastService       → Centralizes notifications
```

### Reactive Programming (RxJS)

- Observable-based data streams
- Operators for data transformation
- Subject usage for inter-component communication
- Async pipe in templates for automatic subscription management

### Form Validation

- Reactive Forms for advanced validation
- Custom validators for business logic
- Real-time validation feedback
- Password confirmation validation

## 📈 Performance Features

- **Lazy Loading**: Feature modules load on-demand
- **Change Detection**: OnPush strategy for optimized rendering
- **HTTP Caching**: Service-level caching for API responses
- **Skeleton Loaders**: Better UX than spinners during loading
- **Async Delay Simulation**: Real-world API processing demonstration

## 🚢 Building for Production

### Frontend Build

```bash
cd frontend
ng build --configuration production
```

Output is in `dist/admin-panel-frontend` directory.

### Backend Build

```bash
cd backend
npm run build
NODE_ENV=production npm start
```

## 📝 Environment-Specific Configuration

### Development Environment (`.env`)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admin-panel
JWT_SECRET=dev_secret_key
NODE_ENV=development
```

### Production Environment (`.env.production`)

```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/admin-panel
JWT_SECRET=production_secret_key_change_this
NODE_ENV=production
```

## 🌟 Key Learning Outcomes

This project demonstrates:

✨ **Angular Framework Mastery:**

- Component lifecycle and data binding
- Services and dependency injection
- Routing with lazy loading and route guards
- Reactive forms with validation
- HTTP interceptors and error handling

✨ **Node.js/Express Expertise:**

- Express middleware chain
- RESTful API design patterns
- MongoDB schema design with Mongoose
- JWT authentication flow
- Error handling and validation

✨ **Full-Stack Integration:**

- Client-server communication
- Async/await patterns
- Database CRUD operations
- Authentication token management
- CORS and security best practices

✨ **UI/UX Design:**

- Responsive design principles
- CSS Grid and Flexbox
- Animation and transition effects
- Loading state indicators
- User feedback systems

## 📋 Evaluation Criteria Fulfillment

| Criterion                            | Status | Implementation                            |
| ------------------------------------ | ------ | ----------------------------------------- |
| Effective use of Angular framework   | ✅     | Modules, Guards, Services, Forms          |
| Knowledge of API and cloud framework | ✅     | RESTful API, async delays, error handling |
| UI aspects and creative design       | ✅     | Material Design, gradients, animations    |
| Clean code architecture              | ✅     | Modular structure, SOLID principles       |
| Original code (not copied)           | ✅     | Custom implementation from scratch        |

## 🔄 CI/CD Considerations

For production deployment:

1. **Frontend**: Deploy to Vercel, Netlify, or AWS S3 + CloudFront
2. **Backend**: Deploy to Heroku, Railway, or AWS EC2
3. **Database**: Use MongoDB Atlas for managed MongoDB service
4. **Environment Secrets**: Use CI/CD platform's secret management

## 📞 Support & Documentation

For detailed component-level documentation, refer to individual README files:

- `backend/README.md` - Backend API documentation
- `frontend/README.md` - Frontend component guide

## 📄 License & Submission

**Project Status**: Code Challenge Submission Complete  
**Submission Date**: May 26, 2026  
**Challenge Deadline**: May 29, 2026  
**Author**: Rajesh Kumar Yadav  
**Company**: NSQTech Private Limited  
**License**: ISC

---

**Built with ❤️ for the NSQTech Code Challenge - Demonstrating professional-grade full-stack development practices**
#   A d m i n P a n l e  
 