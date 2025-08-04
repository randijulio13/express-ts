# Zod Validation Examples

This project includes comprehensive Zod validation schemas for user-related operations. Here's how to use them:

## Validation Schemas Available

### 1. Login Validation

```typescript
import { loginSchema } from "@/requests/UserRequest";

// Validates: email (required, valid format), password (required)
```

### 2. Registration Validation

```typescript
import { registerSchema } from "@/requests/UserRequest";

// Validates: name, email, password, confirmPassword
// - name: 2-50 characters, letters and spaces only
// - email: valid email format
// - password: 6-50 characters
// - confirmPassword: must match password
```

### 3. Update Profile Validation

```typescript
import { updateProfileSchema } from "@/requests/UserRequest";

// Validates: name, email, phone, address (all optional)
// - phone: 10-15 digits, valid phone format
// - address: max 200 characters
```

### 4. Change Password Validation

```typescript
import { changePasswordSchema } from "@/requests/UserRequest";

// Validates: currentPassword, newPassword, confirmNewPassword
// - newPassword: 6-50 characters
// - confirmNewPassword: must match newPassword
```

### 5. Forgot Password Validation

```typescript
import { forgotPasswordSchema } from "@/requests/UserRequest";

// Validates: email (required, valid format)
```

### 6. Reset Password Validation

```typescript
import { resetPasswordSchema } from "@/requests/UserRequest";

// Validates: token, newPassword, confirmNewPassword
```

### 7. User ID Validation

```typescript
import { userIdSchema } from "@/requests/UserRequest";

// Validates: id (required, MongoDB ObjectId format)
```

### 8. Pagination Validation

```typescript
import { paginationSchema } from "@/requests/UserRequest";

// Validates: page, limit, search (all optional)
// - page: > 0, defaults to 1
// - limit: 1-100, defaults to 10
// - search: trimmed string
```

## Using Validation Middleware

### 1. Body Validation

```typescript
import { validateBody } from "@/utils/validation";
import { loginSchema } from "@/requests/UserRequest";

router.post("/login", validateBody(loginSchema), UserController.login);
```

### 2. Query Parameter Validation

```typescript
import { validateQuery } from "@/utils/validation";
import { paginationSchema } from "@/requests/UserRequest";

router.get(
  "/users",
  validateQuery(paginationSchema),
  UserController.getAllUsers
);
```

### 3. URL Parameter Validation

```typescript
import { validateParams } from "@/utils/validation";
import { userIdSchema } from "@/requests/UserRequest";

router.get(
  "/users/:id",
  validateParams(userIdSchema),
  UserController.getUserById
);
```

### 4. Combined Validation

```typescript
import { validate } from "@/utils/validation";
import { updateProfileSchema, userIdSchema } from "@/requests/UserRequest";

router.put(
  "/users/:id",
  validate({
    body: updateProfileSchema,
    params: userIdSchema,
  }),
  UserController.updateProfile
);
```

## Error Response Format

When validation fails, the middleware returns a structured error response:

```json
{
  "success": false,
  "message": "Validasi gagal",
  "errors": [
    {
      "field": "email",
      "message": "Format email tidak valid"
    },
    {
      "field": "password",
      "message": "Password minimal 6 karakter"
    }
  ]
}
```

## TypeScript Types

All schemas include TypeScript types for type safety:

```typescript
import {
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest
} from "@/requests/UserRequest";

// In your controller
static async login(req: Request, res: Response) {
  const { email, password }: LoginRequest = req.body;
  // email and password are now properly typed
}
```

## Example API Endpoints

### Login

```bash
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Register

```bash
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Update Profile

```bash
PUT /api/users/profile
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "phone": "+6281234567890",
  "address": "Jl. Example No. 123"
}
```

### Get Users with Pagination

```bash
GET /api/users?page=1&limit=10&search=john
```

## Validation Rules Summary

- **Email**: Required, valid email format
- **Password**: 6-50 characters
- **Name**: 2-50 characters, letters and spaces only
- **Phone**: 10-15 digits, valid phone format
- **Address**: Max 200 characters
- **User ID**: MongoDB ObjectId format (24 hex characters)
- **Pagination**: Page > 0, limit 1-100

All error messages are in Indonesian for better user experience.
