import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "./index.js";
import path from "path";

export async function runMigrations() {
  try {
    console.log("Running migrations...");

    // In prod, migrations are in the 'drizzle' folder at the root
    // Adjusting path based on whether we are in 'dist' or 'src'
    const migrationsPath = path.resolve(process.cwd(), "drizzle");

    await migrate(db, { migrationsFolder: migrationsPath });

    console.log("Migrations completed successfully.");
  } catch (error) {
    console.error("Error running migrations:", error);
    process.exit(1);
  }
}

// Allow direct execution
const isDirectRun =
  process.argv[1]?.endsWith("migrate.ts") ||
  process.argv[1]?.endsWith("migrate.js");

if (isDirectRun) {
  runMigrations()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
