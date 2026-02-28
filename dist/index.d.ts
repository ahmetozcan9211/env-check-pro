import { ZodRawShape, ZodObject, z, ZodError } from 'zod';
export { z } from 'zod';

interface ValidateEnvOptions {
    /**
     * If true, it won't call process.exit(1) on failure.
     * Useful for testing or custom error handling.
     * @default false
     */
    skipExit?: boolean;
    /**
     * Custom message to show on success.
     */
    successMessage?: string;
    /**
     * Environment object to validate. Defaults to process.env.
     */
    env?: Record<string, string | undefined>;
}
declare function validateEnv<T extends ZodRawShape>(schema: ZodObject<T> | T, options?: ValidateEnvOptions): z.infer<ZodObject<T>>;

declare function logSuccess(message: string): void;
declare function logError(message: string): void;
declare function logValidationErrors(error: ZodError): void;

export { type ValidateEnvOptions, logError, logSuccess, logValidationErrors, validateEnv };
