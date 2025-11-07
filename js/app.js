// Mostrar fecha actual en la portada
document.getElementById("fecha").textContent = new Date().toLocaleDateString();

// Cargar registros guardados al iniciar
document.addEventListener("DOMContentLoaded", mostrarEntradas);

const form = document.getElementById("formBitacora");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fecha = document.getElementById("fechaEntrada").value;
  const actividad = document.getElementById("actividad").value.trim();
  const observaciones = document.getElementById("observaciones").value.trim();
  const imagenInput = document.getElementById("imagen");

  if (!fecha || !actividad) {
    alert("Por favor completa los campos obligatorios.");
    return;
  }

  let imagenBase64 = "";
  if (imagenInput.files.length > 0) {
    const archivo = imagenInput.files[0];
    imagenBase64 = await convertirABase64(archivo);
  }

  const nuevaEntrada = { fecha, actividad, observaciones, imagen: imagenBase64 };
  guardarEntrada(nuevaEntrada);
  form.reset();
  mostrarEntradas();
});

// Convertir imagen a Base64
function convertirABase64(file) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.readAsDataURL(file);
    lector.onload = () => resolve(lector.result);
    lector.onerror = (error) => reject(error);
  });
}

// Guardar en localStorage
function guardarEntrada(entrada) {
  const entradas = JSON.parse(localStorage.getItem("bitacora")) || [];
  entradas.push(entrada);
  localStorage.setItem("bitacora", JSON.stringify(entradas));
}

// Mostrar todas las entradas
function mostrarEntradas() {
  const contenedor = document.getElementById("listaEntradas");
  const entradas = JSON.parse(localStorage.getItem("bitacora")) || [];
  contenedor.innerHTML = "";

  if (entradas.length === 0) {
    contenedor.innerHTML = "<p>No hay registros todavía.</p>";
    return;
  }

  entradas.forEach((e) => {
    const div = document.createElement("div");
    div.classList.add("entrada");
    div.innerHTML = `
      <strong>Fecha:</strong> ${e.fecha}<br>
      <strong>Actividad:</strong> ${e.actividad}<br>
      <strong>Observaciones:</strong> ${e.observaciones || "Ninguna"}
    `;

    if (e.imagen) {
      const img = document.createElement("img");
      img.src = e.imagen;
      img.alt = "Evidencia del avance";
      div.appendChild(img);
    }

    contenedor.appendChild(div);
  });
}
