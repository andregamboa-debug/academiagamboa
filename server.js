// Servidor de la Academia: muestra las páginas y guarda el formulario en MySQL
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Railway entrega la conexión en la variable MYSQL_URL
const pool = mysql.createPool(process.env.MYSQL_URL || {
  host: "localhost",
  user: "root",
  password: "",
  database: "railway"
});

app.post("/api/contacto", async (req, res) => {
  const { apellidos_nombres, direccion, correo, comentarios } = req.body;

  if (!apellidos_nombres || !direccion || !correo) {
    return res.status(400).json({ mensaje: "Faltan datos obligatorios." });
  }

  try {
    await pool.query(
      "INSERT INTO informacion (apellidos_nombres, direccion, correo, comentarios) VALUES (?, ?, ?, ?)",
      [apellidos_nombres, direccion, correo, comentarios || ""]
    );
    res.json({ mensaje: "¡Gracias! Tus datos fueron enviados correctamente." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al guardar en la base de datos." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor en el puerto " + PORT));
