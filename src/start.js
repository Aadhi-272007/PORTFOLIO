import { createStart, createCsrfMiddleware } from "@tanstack/react-start";
import { errorCaptureFunctionMiddleware, errorCaptureRequestMiddleware } from "./lib/error-capture.js";
export const startInstance = createStart(() => ({
  requestMiddleware: [errorCaptureRequestMiddleware, createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" })],
  functionMiddleware: [errorCaptureFunctionMiddleware],
}));
