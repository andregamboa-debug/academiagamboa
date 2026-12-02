<?php
// =========================================================
// Recibe el formulario de Contactos y lo guarda en MySQL
// Portafolio — Andre Airton Gamboa Vilcatoma
// =========================================================
mysqli_report(MYSQLI_REPORT_OFF);
ini_set("display_errors", "0"); // los avisos de PHP no deben romper la respuesta JSON
require __DIR__ . "/config.php";

// ¿La petición viene de JavaScript (fetch) o de un envío normal?
$esFetch = isset($_SERVER["HTTP_X_REQUESTED_WITH"]) && $_SERVER["HTTP_X_REQUESTED_WITH"] === "fetch";

function responder($ok, $mensaje) {
    global $esFetch;
    if ($esFetch) {
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode(["ok" => $ok, "mensaje" => $mensaje]);
    } else {
        echo "<script>alert(" . json_encode($mensaje) . "); window.location = 'index.html#contactos';</script>";
    }
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    responder(false, "Método no permitido.");
}

// Campo anti-spam: si viene lleno, es un robot
if (!empty($_POST["web"])) {
    responder(true, "¡Gracias! Tu mensaje fue enviado correctamente.");
}

// Variables del formulario
$nombres = trim($_POST["nombres"] ?? "");
$celular = trim($_POST["celular"] ?? "");
$correo  = trim($_POST["correo"] ?? "");
$mensaje = trim($_POST["mensaje"] ?? "");

// Validaciones (también en el servidor, por seguridad)
if (mb_strlen($nombres) < 3 || mb_strlen($nombres) > 80) responder(false, "Escribe tus apellidos y nombres.");
if (!preg_match('/^9\d{8}$/', $celular))                  responder(false, "El celular debe tener 9 dígitos.");
if (!filter_var($correo, FILTER_VALIDATE_EMAIL))           responder(false, "Escribe un correo válido.");
if (mb_strlen($mensaje) < 1 || mb_strlen($mensaje) > 1000) responder(false, "Escribe tu mensaje (máximo 1000 caracteres).");

// Conexión
$conexion = @mysqli_connect($host, $usuario, $clave, $basedatos);
if (!$conexion) {
    responder(false, "No se pudo conectar a la base de datos \"$basedatos\": " . mysqli_connect_error());
}
mysqli_set_charset($conexion, "utf8mb4");

// Insertar con sentencia preparada (evita inyección SQL)
$sql = "INSERT INTO mensajes (nombres, celular, correo, mensaje) VALUES (?, ?, ?, ?)";
$sentencia = mysqli_prepare($conexion, $sql);
if (!$sentencia) {
    responder(false, "Falta la tabla mensajes: importa portafolio.sql en phpMyAdmin.");
}
mysqli_stmt_bind_param($sentencia, "ssss", $nombres, $celular, $correo, $mensaje);

if (mysqli_stmt_execute($sentencia)) {
    responder(true, "¡Gracias, $nombres! Tu mensaje fue enviado correctamente.");
} else {
    responder(false, "Problemas al enviar. Inténtalo de nuevo.");
}
