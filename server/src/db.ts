import { Pool } from "pg"; //import pool method from pg node module

// "A pool keeps several database connections open and lends them out per query,
// which is much faster than reconnecting every time".

// create instance of pool class at the value of LOCAL_DATABASE_URL
// production (Plesk) sets DATABASE_URL instead, and .env is never uploaded there,
// so fall back to DATABASE_URL when LOCAL_DATABASE_URL is not set
export const pool = new Pool({
  connectionString: process.env.LOCAL_DATABASE_URL ?? process.env.DATABASE_URL,
});
