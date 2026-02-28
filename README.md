<div align="center">
  <img src="https://raw.githubusercontent.com/colinhacks/zod/master/logo.svg" height="80" alt="Zod Logo" />
  <h1>env-check-pro</h1>
  <p>A stylish, deeply-typed, and beautiful environment variable validator for Node.js using Zod.</p>

  <!-- Badges -->
  <p>
    <a href="https://www.npmjs.com/package/env-check-pro"><img src="https://img.shields.io/npm/v/env-check-pro.svg?style=flat-square&color=blue" alt="NPM Version" /></a>
    <a href="https://www.npmjs.com/package/env-check-pro"><img src="https://img.shields.io/npm/dt/env-check-pro.svg?style=flat-square&color=green" alt="NPM Downloads" /></a>
    <a href="https://github.com/ahmetozcan/env-check-pro/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/env-check-pro.svg?style=flat-square&color=orange" alt="License" /></a>
    <img src="https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square&logo=typescript" alt="TypeScript" />
  </p>
</div>

<br />

Are you tired of debugging your application only to find out you forgot to add a variable to your `.env` file? **`env-check-pro`** solves this problem by validating your environment variables at startup, providing **beautiful**, easy-to-read error messages in the terminal, and giving you 100% type safety.

## ✨ Why `env-check-pro`?

- 🛡️ **Type-safe:** Built on top of [Zod](https://github.com/colinhacks/zod), giving you full autocomplete and type inference.
- 🎨 **Beautiful Developer Experience (DX):** Uses `picocolors` to print highly readable, organized error logs to the terminal when validation fails.
- 🚀 **Fail Fast:** Instantly stops process execution (`process.exit(1)`) on invalid environment variables.
- 📦 **Zero Config:** Works right out of the box with CommonJS and ESModules.

---

## 🎨 Error Output Example

When an environment variable is missing or invalid, the console output looks like this. It is designed to be instantly readable:

```text
✖ Environment variable validation failed!
  ► DATABASE_URL: Invalid URL
  ► PORT: Invalid string: must match pattern /^\d+$/
  ► API_KEY: API key must be at least 10 characters long

Please check your .env file or environment variables.
```

---

## 📦 Installation

```bash
npm install env-check-pro zod
# or
yarn add env-check-pro zod
# or
pnpm add env-check-pro zod
```

---

## 🚀 Usage Guide

Create a file where you define and export your validated environment variables (for e.g., `src/env.ts`):

```typescript
import { validateEnv, z } from 'env-check-pro';

// 1. Define your schema using Zod
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.string().regex(/^\d+$/).transform(Number),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  API_KEY: z.string().min(10, 'API key must be at least 10 characters long'),
});

// 2. Validate process.env
// If it fails, it prints a beautiful error message and exits the process!
export const env = validateEnv(envSchema);
```

Then use it anywhere in your app with perfect auto-complete:

```typescript
import { env } from './env';

console.log(`Server starting in ${env.NODE_ENV} mode...`);
console.log(`Database connected at ${env.DATABASE_URL}`);
// env.PORT is strictly typed as a Number!
```

---

## ⚙️ Advanced Options

You can pass an options object as the second argument to `validateEnv`:

```typescript
const env = validateEnv(schema, {
  // Do not exit process (process.exit(1)) upon failure. Default is false.
  skipExit: true, 
  
  // Custom message printed when validation passes
  successMessage: '✅ All environment variables are ready!', 
  
  // Custom Object to validate against instead of process.env
  env: customEnvObject 
});
```

---

## 📄 License

[MIT](LICENSE) © Ahmet Ozcan
