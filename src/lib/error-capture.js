import { createMiddleware } from "@tanstack/react-start";
export const errorCaptureRequestMiddleware = createMiddleware({type:"request"}).server(async ({next})=>{try{return await next()}catch(error){console.error("[Request Error]",error);throw error}});
export const errorCaptureFunctionMiddleware = createMiddleware({type:"function"}).server(async ({next})=>{try{return await next()}catch(error){console.error("[Server Function Error]",error);throw error}});
