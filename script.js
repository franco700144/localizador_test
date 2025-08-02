// Actualizar fecha y hora cada segundo
function actualizarFechaHora() {
  const ahora = new Date();

  const fecha = ahora.toLocaleDateString("es-PE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const hora = ahora.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  document.getElementById("fecha").textContent = fecha;
  document.getElementById("hora").textContent = hora;
}

// Obtener ubicación del usuario
function obtenerUbicacion() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        document.getElementById("ubicacion").textContent =
          `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`;
      },
      (err) => {
        document.getElementById("ubicacion").textContent =
          "No se pudo obtener la ubicación.";
      }
    );
  } else {
    document.getElementById("ubicacion").textContent =
      "Geolocalización no soportada.";
  }
}

// Ejecutar funciones
actualizarFechaHora();
obtenerUbicacion();
setInterval(actualizarFechaHora, 1000);
