import { Pool } from "pg";

export const pool = new Pool({
  database: "bearfoot",
  port: 5432,
  host: "localhost",
  user: "postgres",
  password: "6570",
});

pool
  .connect()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log("Failed connect to DB", err);
  });

  