let tareas = [
    { id: 16, descripcion: "Hacer mercado", estado: true },
    { id: 60, descripcion: "Estudiar para la prueba", estado: false },
    { id: 24, descripcion: "Sacar a pasear a Apolo", estado: false }
];

const lista = document.getElementById("lista-tareas");
const total = document.getElementById("contador-total");
const realizadas = document.getElementById("contador-realizadas");
const input = document.getElementById("texto-tarea");
const agregar = document.getElementById("boton-agregar");

function renderizar() {
    lista.innerHTML = "";
    tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.className = tarea.estado ? "checked" : "";

    li.innerHTML = `
            <div class="id-tarea">
            ${tarea.id}. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            ${tarea.descripcion}</div> 
            <div class="acciones">
                <input 
                    type="checkbox" 
                    ${tarea.estado ? "checked" : ""}
                    onchange="cambiarEstado(${tarea.id})">
                    <button onclick="borrarTarea(${tarea.id})">🗑️</button>
            </div>
    `;
    lista.appendChild(li);
    });


    total.textContent = tareas.length;
    realizadas.textContent = tareas.filter(t => t.estado).length;
}

agregar.addEventListener("click", () => {
    const texto = input.value.trim();
    if (texto === "") return alert("Debes escribir una tarea");
    const nuevaTarea = {
        id: Math.floor(Math.random() * 99) + 1,
        descripcion: texto,
        estado: false
    };
    tareas.push(nuevaTarea);
    input.value = "";
    renderizar();
});


function cambiarEstado(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) tarea.estado = !tarea.estado;
    renderizar();
}


function borrarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    renderizar();
}

renderizar();