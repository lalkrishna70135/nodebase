import { initTRPC } from "@trpc/server";
import { init } from "next/dist/compiled/webpack/webpack";
import { cache } from "react";

export const createTRPCContext = cache(async()=>{
  /** 
   * @see https://trpc.io/docs/context 
   */
  return {userId: "user_123"};
}) ;

const t = initTRPC.create({
    /** 
   * @see https://trpc.io/docs/server/data-transformers 
   */
  // transformer: superjson,
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure; 