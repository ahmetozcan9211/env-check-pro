"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  logError: () => logError,
  logSuccess: () => logSuccess,
  logValidationErrors: () => logValidationErrors,
  validateEnv: () => validateEnv,
  z: () => import_zod2.z
});
module.exports = __toCommonJS(index_exports);

// src/validator.ts
var import_zod = require("zod");

// src/logger.ts
var import_picocolors = __toESM(require("picocolors"));
function logSuccess(message) {
  console.log(`
${import_picocolors.default.green("\u2714")} ${import_picocolors.default.bold(message)}`);
}
function logError(message) {
  console.log(`
${import_picocolors.default.red("\u2716")} ${import_picocolors.default.bold(message)}`);
}
function logValidationErrors(error) {
  logError("Environment variable validation failed!");
  error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    const errorMessage = issue.message;
    console.log(`  ${import_picocolors.default.red("\u25BA")} ${import_picocolors.default.bold(import_picocolors.default.yellow(path))}: ${errorMessage}`);
  });
  console.log(`
${import_picocolors.default.dim("Please check your .env file or environment variables.")}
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
  if (schema instanceof import_zod.ZodObject) {
    finalSchema = schema;
  } else {
    finalSchema = import_zod.z.object(schema);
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
var import_zod2 = require("zod");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  logError,
  logSuccess,
  logValidationErrors,
  validateEnv,
  z
});
