import { z, validateEnv } from './src/index';

// 1. Define your environment schema
const envSchema = z.object({
    DATABASE_URL: z.string().url(),
    PORT: z.string().regex(/^\d+$/).transform(Number),
    NODE_ENV: z.enum(['development', 'production', 'test']),
    API_KEY: z.string().min(10, 'API key must be at least 10 characters long'),
});

console.log('--- TEST 1: INVALID ENVIRONMENT ---');
// Provide an invalid mock environment to see the beauty of the error logger
const invalidEnv = {
    DATABASE_URL: 'not-a-url',
    PORT: 'abc',
    // NODE_ENV is missing
    API_KEY: 'short',
};

try {
    validateEnv(envSchema, { env: invalidEnv, skipExit: true });
} catch (e) {
    // We expect this to fail and log beautifully
}

console.log('\n--- TEST 2: VALID ENVIRONMENT ---');
const validEnv = {
    DATABASE_URL: 'postgres://user:pass@localhost:5432/db',
    PORT: '8080',
    NODE_ENV: 'development',
    API_KEY: 'super-secret-key-1234',
};

const parsedEnv = validateEnv(envSchema, { env: validEnv, skipExit: true });
console.log('Parsed valid variables:', parsedEnv);
