import { Pool } from "pg"; //import pool method from pg node module

// "A pool keeps several database connections open and lends them out per query,
// which is much faster than reconnecting every time".

// create instance of pool class at the value of LOCAL_DATABASE_URL
export const pool = new Pool({ connectionString: process.env.LOCAL_DATABASE_URL });
