import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Configuración de la base de datos
export const pool = new Pool({
user: process.env.DB_USER,
host: process.env.DB_HOST,
database: process.env.DB_NAME,
password: process.env.DB_PASSWORD,
port: Number(process.env.DB_PORT),
});

// Verifica la conexión
pool.connect()
.then(() => console.log("📡 Conectado a la veterinaria"))
.catch(err => console.error("Error de conexión a veterinaria:", err));
