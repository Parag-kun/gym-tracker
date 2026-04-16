import pino from "pino";
import { env } from "./env.js";

const transport =
  env.NODE_ENV !== "prod"
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      }
    : undefined;

export const logger = pino({
  transport,
});
