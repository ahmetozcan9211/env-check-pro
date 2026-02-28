import pc from 'picocolors';
import { ZodError } from 'zod';

export function logSuccess(message: string) {
    console.log(`\n${pc.green('✔')} ${pc.bold(message)}`);
}

export function logError(message: string) {
    console.log(`\n${pc.red('✖')} ${pc.bold(message)}`);
}

export function logValidationErrors(error: ZodError) {
    logError('Environment variable validation failed!');

    error.issues.forEach((issue) => {
        const path = issue.path.join('.');
        const errorMessage = issue.message;
        console.log(`  ${pc.red('►')} ${pc.bold(pc.yellow(path))}: ${errorMessage}`);
    });

    console.log(`\n${pc.dim('Please check your .env file or environment variables.')}\n`);
}
