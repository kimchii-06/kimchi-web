import { defineConfig } from 'drizzle-kit';

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	dialect: 'postgresql',
	// Only push, migrate and studio connect to a database, and drizzle-kit rejects an empty url for them.
	// `drizzle-kit generate` must work without DATABASE_URL, e.g. in CI.
	dbCredentials: { url: process.env.DATABASE_URL ?? '' },
	verbose: true,
	strict: true
});
