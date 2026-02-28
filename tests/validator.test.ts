import { describe, it, expect, vi, beforeEach } from 'vitest';
import { z } from 'zod';
import { validateEnv } from '../src/validator';
import * as logger from '../src/logger';

// Mock console.log and process.exit to prevent cluttering test output and failing the test runner
vi.spyOn(console, 'log').mockImplementation(() => { });

// Partial mock for logger to avoid actual terminal output during tests
vi.mock('../src/logger', async (importOriginal) => {
    const actual = await importOriginal<typeof import('../src/logger')>();
    return {
        ...actual,
        logSuccess: vi.fn(),
        logValidationErrors: vi.fn(),
        logError: vi.fn(),
    };
});

describe('env-check-pro validator', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should pass validation when environment variables are correct', () => {
        const schema = {
            API_KEY: z.string().min(5),
            PORT: z.string().regex(/^\d+$/).transform(Number),
        };

        const mockEnv = {
            API_KEY: 'secret123',
            PORT: '3000',
        };

        const result = validateEnv(schema, { env: mockEnv, skipExit: true });

        expect(result).toEqual({ API_KEY: 'secret123', PORT: 3000 });
        expect(logger.logSuccess).toHaveBeenCalledWith('Environment variables validated successfully!');
    });

    it('should throw an error and log validation issues when environment variables are missing/invalid', () => {
        const schema = z.object({
            DATABASE_URL: z.string().url(),
            NODE_ENV: z.enum(['development', 'production', 'test']),
        });

        const mockEnv = {
            DATABASE_URL: 'invalid-url', // Invalid
            // NODE_ENV is missing
        };

        expect(() => validateEnv(schema, { env: mockEnv, skipExit: true })).toThrowError('Environment validation failed');
        expect(logger.logValidationErrors).toHaveBeenCalled();
    });

    it('should use deep nested objects if passed deeply nested schema (though rare for envs)', () => {
        const schema = z.object({
            FEATURE_FLAGS: z.object({
                NEW_UI: z.boolean()
            })
        });

        const mockEnv = {
            FEATURE_FLAGS: {
                NEW_UI: true
            }
        } as any; // Type assertion since envs are usually flat strings, but logic should handle objects

        const result = validateEnv(schema, { env: mockEnv, skipExit: true });
        expect(result.FEATURE_FLAGS.NEW_UI).toBe(true);
    });
});
