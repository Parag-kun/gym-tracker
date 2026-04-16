import { app } from "./app.js";
import { env } from "@/utils/env.js";
import { logger } from "@/utils/logger.js";

function startServer() {
  try {
    app.listen(env.PORT, () => {
      logger.info(`Server is running on port ${env.PORT}`);
      logger.info(`Current env: ${env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error(error, "Error starting server:");
    process.exit(1);
  }
}

startServer();
