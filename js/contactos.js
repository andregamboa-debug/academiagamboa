// Formulario de contactos: valida los datos y los envía al servidor (server.js)
$("body,html").hide().fadeIn(1500);

$("#formContacto").on("submit", async function (e) {
  e.preventDefault();

  const datos = {
    apellidos_nombres: $("#apellidos_nombres").val().trim(),
    direccion: $("#direccion").val().trim(),
    correo: $("#correo").val().trim(),
    comentarios: $("#comentarios").val().trim()
  };

  // Validación
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo);
  $("#apellidos_nombres").toggleClass("is-invalid", datos.apellidos_nombres === "");
  $("#direccion").toggleClass("is-invalid", datos.direccion === "");
  $("#correo").toggleClass("is-invalid", !correoValido);

  if (datos.apellidos_nombres === "" || datos.direccion === "" || !correoValido) {
    mostrarMensaje("Completa los campos marcados en rojo.", "warning");
    return;
  }

  $("#btnEnviar").prop("disabled", true).text("Enviando...");

  try {
    const respuesta = await fetch("/api/contacto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();

    if (respuesta.ok) {
      mostrarMensaje(resultado.mensaje, "success");
      $("#formContacto")[0].reset();
    } else {
      mostrarMensaje(resultado.mensaje || "No se pudo enviar el mensaje.", "danger");
    }
  } catch (error) {
    mostrarMensaje("Error de conexión con el servidor.", "danger");
  }

  $("#btnEnviar").prop("disabled", false).text("Enviar");
});

function mostrarMensaje(texto, tipo) {
  $("#mensaje").html('<div class="alert alert-' + tipo + '">' + texto + "</div>");
}
