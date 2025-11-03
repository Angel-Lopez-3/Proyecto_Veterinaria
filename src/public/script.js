// Escucha el envío del formulario
document.getElementById("animalForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    // Obtener los valores del formulario
    const nombre = document.getElementById("nombre").value.trim();
    const especie = document.getElementById("especie").value.trim();
    const edad = parseInt(document.getElementById("edad").value.trim());
    const propietario = document.getElementById("propietario").value.trim();
    const telefono = document.getElementById("telefono").value.trim(); // <- se mantiene como string

    // Enviar los datos al servidor (POST)
    const response = await fetch("/api/datos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, especie, edad, propietario, telefono })
    });

    if (response.ok) {
        alert("🐾 Animal agregado correctamente");
        cargarAnimales(); // recargar lista
        document.getElementById("animalForm").reset(); // limpiar formulario
    } else {
        alert("❌ Error al agregar el animal");
    }
});

// Función para cargar los animales desde el servidor (GET)
async function cargarAnimales() {
    const response = await fetch("/api/datos");
    const animales = await response.json();

    const animalList = document.getElementById("animalList");
    animalList.innerHTML = "";


    // supongo que ya tienes: const animales = await response.json();
animales.forEach(animal => {
const li = document.createElement("li");
li.classList.add("animal-item");

li.innerHTML = `
<div class="row">
    <div class="col name"><strong>${animal.nombre}</strong></div>
    <div class="col meta">(${animal.especie}, ${animal.edad} año${animal.edad === 1 ? '' : 's'})</div>
    <div class="col owner">Propietario: ${animal.propietario}</div>
    <div class="col phone">📞 ${animal.telefono}</div>
</div>
`;

// append al elemento correcto (animalList)
animalList.appendChild(li);
});

    
}

// Cargar animales automáticamente al abrir la página
cargarAnimales();
