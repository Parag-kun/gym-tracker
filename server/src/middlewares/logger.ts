import { pinoHttp } from "pino-http";
import { logger } from "@/utils/logger.js";

export const loggerMiddleware = () => {
  return pinoHttp({
    logger,
    // Custom success message
    customSuccessMessage: (req, res, responseTime) => {
      return `${req.url} - ${res.statusCode} (${responseTime}ms)`;
    },
    // Custom error message
    customErrorMessage: (req, res, err) => {
      return `${req.url} - ${res.statusCode} (Error: ${err.message})`;
    },
    // Keep relevant request/response data
    serializers: {
      req: (req) => ({
        method: req.method,
        url: req.url,
        query: req.query,
        headers: {
          host: req.headers.host,
          "user-agent": req.headers["user-agent"],
        },
      }),
      res: (res) => ({
        statusCode: res.statusCode,
      }),
    },
  });
};
