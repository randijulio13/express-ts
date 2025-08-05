# Express TypeScript - Opinionated Backend Framework

A production-ready, opinionated Express.js backend framework built with TypeScript, featuring a clean architecture, job queues, email system, authentication, and more.

## 🚀 Features

- **TypeScript First** - Full TypeScript support with strict typing
- **Clean Architecture** - Separation of concerns with controllers, services, repositories
- **Authentication System** - JWT-based authentication with middleware
- **Database Integration** - Prisma ORM with MySQL/MariaDB support
- **Job Queue System** - BullMQ with Redis for background processing
- **Email System** - Nodemailer with Edge.js templating
- **Cron Jobs** - Scheduled task execution
- **Validation** - Zod schema validation
- **Error Handling** - Centralized error handling middleware
- **Environment Configuration** - Type-safe configuration management
- **CORS Support** - Cross-origin resource sharing enabled
- **Password Hashing** - bcrypt for secure password storage

## 📁 Project Structure

```
express-ts/
├── cmd/                    # Application entry points
│   ├── app.ts             # Main Express server
│   ├── worker.ts          # Job queue worker
│   └── cron.ts            # Cron job scheduler
├── config/                # Configuration management
│   └── index.ts           # Environment configuration
├── http/                  # HTTP layer
│   ├── controllers/       # Request handlers
│   ├── middlewares/       # Express middlewares
│   └── routers/           # Route definitions
├── services/              # Business logic layer
├── repositories/          # Data access layer
├── jobs/                  # Background job system
│   ├── processors/        # Job processors
│   ├── queues/            # Queue definitions
│   └── workers/           # Worker implementations
├── libs/                  # External library configurations
├── middlewares/           # Global middlewares
├── templates/             # Email templates (Edge.js)
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
├── validators/            # Request validation schemas
└── prisma/                # Database schema and migrations
```

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js 5.x
- **Database**: MySQL/MariaDB with Prisma ORM
- **Cache/Queue**: Redis with BullMQ
- **Authentication**: JWT with bcrypt
- **Email**: Nodemailer with Edge.js templates
- **Validation**: Zod
- **Scheduling**: node-cron
- **Development**: tsx for fast development

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MySQL/MariaDB
- Redis

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd express-ts
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env
   ```

   Configure your `.env` file:

   ```env
   # Database
   DATABASE_URL="mysql://user:password@localhost:3306/database"
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=password
   DB_NAME=express_ts

   # JWT
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=1d

   # Redis
   REDIS_URL=redis://localhost:6379

   # SMTP
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password

   # App
   APP_NAME="Express TS App"
   FRONTEND_URL=http://localhost:3000
   APP_SECRET=your-app-secret
   ```

4. **Database Setup**

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Server**

   ```bash
   npm run dev
   ```

6. **Start Job Workers** (in separate terminal)

   ```bash
   npm run worker:dev
   ```

7. **Start Cron Jobs** (in separate terminal)
   ```bash
   npm run cron:dev
   ```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run worker` - Start job queue worker
- `npm run worker:dev` - Start worker with hot reload
- `npm run cron` - Start cron job scheduler
- `npm run cron:dev` - Start cron with hot reload

## 🏗️ Architecture

This project follows a clean, layered architecture:

### HTTP Layer (`http/`)

- **Controllers**: Handle HTTP requests and responses
- **Routers**: Define API routes and endpoints
- **Middlewares**: Request processing and validation

### Business Logic Layer (`services/`)

- **Services**: Core business logic and orchestration
- **Job Services**: Background job management

### Data Access Layer (`repositories/`)

- **Repositories**: Database operations and data access

### Background Processing (`jobs/`)

- **Queues**: Job queue definitions
- **Processors**: Job execution logic
- **Workers**: Background job workers

## 🔐 Authentication

The authentication system includes:

- JWT token generation and validation
- Password hashing with bcrypt
- Middleware for protected routes
- Email verification system

### Example Protected Route

```typescript
import { authMiddleware } from "@/middlewares/auth.middleware";

router.get("/profile", authMiddleware, userController.getProfile);
```

## 📧 Email System

Built-in email functionality with:

- Nodemailer for SMTP delivery
- Edge.js templating engine
- Queue-based email processing
- Templates for verification and password reset

## 🗄️ Database

- **ORM**: Prisma with MySQL/MariaDB
- **Migrations**: Automatic schema management
- **Type Safety**: Generated TypeScript types
- **Relationships**: Full relational database support

## 🔄 Job Queues

Background job processing with:

- **BullMQ**: Redis-based job queue
- **Workers**: Separate processes for job execution
- **Retry Logic**: Automatic retry on failure
- **Monitoring**: Job status tracking

## ⏰ Cron Jobs

Scheduled task execution:

- **node-cron**: Cron expression support
- **Separate Process**: Isolated cron execution
- **Error Handling**: Robust error management

## 🧪 Validation

Request validation using Zod:

- **Schema Validation**: Type-safe request validation
- **Error Messages**: Custom validation error handling
- **Middleware Integration**: Automatic validation

## 🔧 Configuration

Centralized configuration management:

- **Environment Variables**: Type-safe env config
- **Default Values**: Sensible defaults
- **Validation**: Runtime configuration validation

## 📚 API Documentation

### Authentication Endpoints

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/verify-email` - Email verification

### User Endpoints

- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `DELETE /users/profile` - Delete user account

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Docker (Recommended)

```bash
docker-compose up -d
```

### Environment Variables

Ensure all required environment variables are set in production.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the example files

---

**Built with ❤️ using Express.js and TypeScript**
