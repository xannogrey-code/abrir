// Convierte el hash de la URL en un enlace obsidian:// al vault Cerebro.
const PREFIJO = "obsidian://open?vault=Cerebro&file=";

function enlaceObsidian(hash) {
  let ruta = String(hash || "").replace(/^#/, "");
  try { ruta = decodeURIComponent(ruta); } catch (e) { /* % suelto: se usa el texto tal cual */ }
  ruta = ruta.trim();
  if (!ruta) return null;
  return PREFIJO + encodeURIComponent(ruta);
}

if (typeof module !== "undefined") module.exports = { enlaceObsidian };

if (typeof document !== "undefined") {
  const enlace = enlaceObsidian(location.hash);
  const boton = document.getElementById("abrir");
  const estado = document.getElementById("estado");
  if (enlace) {
    boton.href = enlace;
    boton.hidden = false;
    if (location.search !== "?prueba") location.replace(enlace);
  } else {
    estado.textContent = "Este enlace no trae ninguna nota.";
  }
}
