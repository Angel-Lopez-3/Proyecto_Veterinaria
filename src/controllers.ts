import type { Request, Response } from "express";
import { pool } from "./db.ts";

// Controlador para obtener datos
export const getData = async (req: Request, res: Response): Promise<void> => {
try {
const result = await pool.query("SELECT * FROM animales");
res.status(200).json(result.rows);
} catch (error) {
console.error("Error al obtener datos:", error);
res.status(500).json({ message: "Error obteniendo datos", error });
}
};

// Controlador para insertar datos
export const postData = async (req: Request, res: Response): Promise<void> => {
try {
const { nombre, especie, edad, propietario, telefono } = req.body;

// Validación básica antes de insertar
if (!nombre || !especie || !edad || !propietario || !telefono) {
    res.status(400).json({ message: "Todos los campos son obligatorios" });
    return;
}

await pool.query(
    "INSERT INTO animales (nombre, especie, edad, propietario, telefono) VALUES ($1, $2, $3, $4, $5)",
    [nombre, especie, edad, propietario, telefono]
);

res.status(201).json({ message: "Datos insertados correctamente" });
} catch (error) {
console.error("Error al insertar datos:", error);
res.status(500).json({ message: "Error insertando datos", error });
}
};
