import { Pool } from "pg";

const pool = new Pool({ //get data from sql database
    user: "postgres",
    password: "1234",
    host: "localhost",
    port: 5433,
    database: "tododb"
});

export default pool;