#!/bin/sh

# Exit on error
set -e

echo "Running database migrations..."
node dist/core/db/migrate.js

echo "Seeding initial data if necessary..."
node dist/core/db/seed.js

echo "Starting the application..."
npm start
