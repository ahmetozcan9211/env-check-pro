import { z, ZodTypeAny, ZodObject, ZodRawShape, TypeOf } from 'zod';
import { logSuccess, logValidationErrors } from './logger';

export interface ValidateEnvOptions {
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

export function validateEnv<T extends ZodRawShape>(
    schema: ZodObject<T> | T,
    options?: ValidateEnvOptions
): z.infer<ZodObject<T>>;
export function validateEnv<T extends ZodRawShape>(
    schema: ZodObject<T> | T,
    options: ValidateEnvOptions = {}
): any {
    const {
        skipExit = false,
        successMessage = 'Environment variables validated successfully!',
        env = process.env
    } = options;

    let finalSchema: ZodObject<any>;

    if (schema instanceof ZodObject) {
        finalSchema = schema;
    } else {
        finalSchema = z.object(schema);
    }

    const parsed = finalSchema.safeParse(env);

    if (!parsed.success) {
        logValidationErrors(parsed.error);

        if (!skipExit) {
            process.exit(1);
        }

        throw new Error('Environment validation failed');
    }

    logSuccess(successMessage);

    return parsed.data;
}
