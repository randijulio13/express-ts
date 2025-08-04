# Express TypeScript Project

Proyek Express.js dengan TypeScript yang dikonfigurasi dengan alias path dan import yang mudah.

## Fitur

- ✅ Alias `@` untuk folder `src`
- ✅ Import otomatis untuk file `index.ts`
- ✅ Import tanpa ekstensi file
- ✅ TypeScript strict mode
- ✅ Hot reload dengan ts-node-dev

## Struktur Proyek

```
express-ts/
├── src/
│   ├── controllers/
│   │   ├── index.ts          # Export semua controllers
│   │   └── UserController.ts
│   ├── routes/
│   │   └── index.ts          # Export semua routes
│   ├── services/
│   │   ├── index.ts          # Export semua services
│   │   └── UserService.ts
│   ├── utils/
│   │   └── helpers.ts        # Utility functions
│   └── index.ts              # Export utama
├── app.ts                    # Entry point
├── tsconfig.json             # TypeScript config
└── package.json
```

## Cara Menggunakan Alias

### 1. Import dengan Alias `@`

```typescript
// ✅ Menggunakan alias @
import { UserController } from "@/controllers";
import { formatResponse } from "@/utils/helpers";

// ❌ Tanpa alias (relative path)
import { UserController } from "../../controllers/UserController";
```

### 2. Import Otomatis untuk Index Files

```typescript
// ✅ Import otomatis dari index.ts
import { UserController } from "@/controllers";
import indexRouter from "@/routes";

// ❌ Import manual dengan index
import { UserController } from "@/controllers/index";
import indexRouter from "@/routes/index";
```

### 3. Import Tanpa Ekstensi

```typescript
// ✅ Tanpa ekstensi
import { UserController } from "@/controllers/UserController";

// ❌ Dengan ekstensi
import { UserController } from "@/controllers/UserController.ts";
```

## Scripts

```bash
# Development dengan hot reload
npm run dev

# Build project
npm run build

# Run production
npm start
```

## Konfigurasi TypeScript

File `tsconfig.json` sudah dikonfigurasi dengan:

- **Path Mapping**: `@/*` → `src/*`
- **Module Resolution**: Node.js
- **Target**: ES2020
- **Strict Mode**: Enabled
- **Source Maps**: Enabled

## Contoh Penggunaan

### Controller dengan Alias

```typescript
// src/controllers/UserController.ts
import { Request, Response } from "express";
import { formatResponse } from "@/utils/helpers";

class UserController {
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = [
        /* ... */
      ];
      res.json(formatResponse(true, users, "Users retrieved successfully"));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(false, null, "Internal server error"));
    }
  }
}
```

### Routes dengan Alias

```typescript
// src/routes/index.ts
import { Router } from "express";
import { UserController } from "@/controllers";

const router = Router();
router.get("/users", UserController.getAllUsers);
export default router;
```

### Service dengan Alias

```typescript
// src/services/UserService.ts
import { formatResponse } from "@/utils/helpers";

class UserService {
  async getAllUsers() {
    // Implementation
  }
}

export default UserService;
```

### Controller dengan Service

```typescript
// src/controllers/UserController.ts
import { Request, Response } from "express";
import { formatResponse } from "@/utils/helpers";
import { UserService } from "@/services";

class UserController {
  static async getAllUsers(req: Request, res: Response) {
    const userService = new UserService();
    const users = await userService.getAllUsers();
    res.json(formatResponse(true, users));
  }
}
```

### App Entry Point

```typescript
// app.ts
import express from "express";
import indexRouter from "@/routes";

const app = express();
app.use("/", indexRouter);
app.listen(3000);
```

## Dependencies

- `express`: Web framework
- `typescript`: TypeScript compiler
- `ts-node-dev`: Development server dengan hot reload
- `tsconfig-paths`: Support untuk path mapping di runtime
