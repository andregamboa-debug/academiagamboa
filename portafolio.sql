-- =========================================================
-- Base de datos del Portafolio — Andre Airton Gamboa Vilcatoma
-- 1. Crea la base de datos (XAMPP: "portafolio" / InfinityFree: if0_XXXXXXXX_portafolio)
-- 2. Entra a la base en phpMyAdmin > Importar > este archivo
-- =========================================================
CREATE TABLE IF NOT EXISTS mensajes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(80) NOT NULL,
  celular VARCHAR(9) NOT NULL,
  correo VARCHAR(100) NOT NULL,
  mensaje TEXT NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET=utf8mb4;
