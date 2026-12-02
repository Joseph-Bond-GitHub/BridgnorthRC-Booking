// To check the backend is working, http://localhost:5173 should show database time
// If both front end and backend is functional, curl -X GET 'http://localhost:3000/api/health'
// and curl -X GET 'http://localhost:5173/api/health' will return the database time

import "dotenv/config"; // loads .env into process.env (must come first)
import express from "express"; // express provides api constructing methods
import { pool } from "./db"; // see src/db.ts

const app = express(); // create express application

// async is required to use await
app.get("/api/health", async (_req, res) => {
  // declare result as answer of SQL query
  // pool.query assigns this query to one of the open db connections in the pool
  // await pauses the execution of this function until the query is completed
  const result = await pool.query("SELECT now() AS db_time");
  res.json({ dbTime: result.rows[0].db_time });
});

// Define the port used for this application and print to terminal when server started  (for Dev)
const port = Number(process.env.PORT) || 3000;
// starts the http server, telling express to listen for incoming requests on port 3000
// Second argument is a callback that runs once after server starts successfully
// Callback (defined by =>) is function, in this case it prints string to console
app.listen(port, () => console.log(`API on http://localhost:${port}`));
