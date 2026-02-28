// src/validator.ts
import { z, ZodObject } from "zod";

// src/logger.ts
import pc from "picocolors";
function logSuccess(message) {
  console.log(`
${pc.green("\u2714")} ${pc.bold(message)}`);
}
function logError(message) {
  console.log(`
${pc.red("\u2716")} ${pc.bold(message)}`);
}
function logValidationErrors(error) {
  logError("Environment variable validation failed!");
  error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    const errorMessage = issue.message;
    console.log(`  ${pc.red("\u25BA")} ${pc.bold(pc.yellow(path))}: ${errorMessage}`);
  });
  console.log(`
${pc.dim("Please check your .env file or environment variables.")}
`);
}

// src/validator.ts
function validateEnv(schema, options = {}) {
  const {
    skipExit = false,
    successMessage = "Environment variables validated successfully!",
    env = process.env
  } = options;
  let finalSchema;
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
    throw new Error("Environment validation failed");
  }
  logSuccess(successMessage);
  return parsed.data;
}

// src/index.ts
import { z as z2 } from "zod";
export {
  logError,
  logSuccess,
  logValidationErrors,
  validateEnv,
  z2 as z
};
