# Email Verification System

This document describes the email verification system implemented in the Express TS application.

## Features

- **Email Verification**: Users must verify their email before they can log in
- **Secure Tokens**: 64-character hexadecimal verification tokens
- **Token Expiration**: Verification tokens expire after 24 hours
- **Resend Verification**: Users can request a new verification email
- **Beautiful Email Templates**: Modern, responsive email templates using Edge templating
- **SMTP Integration**: Configurable SMTP service for sending emails

## Configuration

### Environment Variables

Add the following variables to your `.env` file:

```env
# SMTP Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="noreply@yourapp.com"

# Application
APP_NAME="Express TS App"
FRONTEND_URL="http://localhost:3000"
```

### Gmail Setup

To use Gmail as your SMTP provider:

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. Use the generated password as `SMTP_PASS`

## API Endpoints

### Register User

```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "message": "Registration successful. Please check your email to verify your account.",
  "data": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Verify Email

```http
GET /auth/verify-email?token=verification-token
```

**Response:**

```json
{
  "message": "Email verified successfully"
}
```

### Resend Verification Email

```http
POST /auth/resend-verification
Content-Type: application/json

{
  "email": "john@example.com"
}
```

**Response:**

```json
{
  "message": "Verification email sent successfully"
}
```

### Login (Updated)

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Note:** Users must verify their email before they can log in successfully.

## Database Schema

The User model has been updated with the following fields:

```prisma
model User {
  id                        String    @id @default(uuid())
  name                      String
  email                     String    @unique
  password                  String
  isEmailVerified           Boolean   @default(false)
  emailVerificationToken    String?
  emailVerificationExpires  DateTime?
  createdAt                 DateTime  @default(now())
  updatedAt                 DateTime  @updatedAt
}
```

## Email Templates

### Verification Email Template

- **File**: `templates/email/verification.edge`
- **Features**:
  - Modern, responsive design
  - Gradient header
  - Clear call-to-action button
  - Security warnings
  - Fallback link

### Password Reset Email Template

- **File**: `templates/email/password-reset.edge`
- **Features**:
  - Similar design to verification email
  - Different color scheme (red gradient)
  - Password reset specific messaging

## Services

### SMTP Service (`services/smtp.service.ts`)

- Configurable SMTP transporter
- Email sending functionality
- Template rendering with Edge
- Error handling

### Auth Service (`services/auth.service.ts`)

- Registration with email verification
- Login with email verification check
- Email verification token management
- Resend verification functionality

## Security Features

1. **Secure Token Generation**: Uses crypto.randomBytes(32) for 64-character tokens
2. **Token Expiration**: 24-hour expiration for verification tokens
3. **Email Verification Required**: Users cannot log in without verifying email
4. **Token Cleanup**: Verification tokens are cleared after successful verification
5. **Rate Limiting**: Consider implementing rate limiting for email sending

## Error Handling

The system handles various error scenarios:

- Invalid verification tokens
- Expired verification tokens
- Already verified emails
- SMTP sending failures
- User not found errors

## Testing

To test the email verification system:

1. Set up your SMTP configuration
2. Register a new user
3. Check your email for the verification link
4. Click the verification link or use the API endpoint
5. Try logging in (should work after verification)
6. Test resend verification functionality

## Troubleshooting

### Email Not Received

- Check SMTP configuration
- Verify email credentials
- Check spam folder
- Ensure SMTP service is working

### Token Expired

- Use the resend verification endpoint
- Tokens expire after 24 hours

### Login Fails After Registration

- Ensure email is verified first
- Check verification token validity
- Verify database records are correct
