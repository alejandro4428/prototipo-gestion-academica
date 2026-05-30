let tareas = [];
let filtroActual = "todas";

function agregarTarea() {
    let texto = document.getElementById("tarea").value;
    let fecha = document.getElementById("fecha").value;

    if (texto === "" || fecha === "") return;

    tareas.push({
        texto,
        fecha,
        estado: "pendiente",
        pdf: null
    });

    guardar();
    mostrar();
}

function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    let hoy = new Date();

    tareas.forEach((t, i) => {
        let fechaT = new Date(t.fecha);
        let diff = (fechaT - hoy) / (1000 * 60 * 60 * 24);

        let clase = "normal";
        if (diff < 0 && t.estado !== "completada") clase = "vencida";
        else if (diff <= 2) clase = "proxima";

        if (t.estado === "completada") clase = "completada";

        if (filtroActual === "pendientes" && t.estado !== "pendiente") return;
        if (filtroActual === "completadas" && t.estado !== "completada") return;

        let li = document.createElement("li");
        li.className = clase;

        li.innerHTML = `
            <strong>${t.texto}</strong><br>
            📅 ${t.fecha}<br>
            📌 Estado: ${t.estado}<br><br>

            <button onclick="completar(${i})">✔ Completar</button>
            <button onclick="posponer(${i})">⏳ Posponer</button>
            <button onclick="eliminar(${i})">❌ Eliminar</button>
            <br><br>

            <input type="file" accept="application/pdf" onchange="subirPDF(event, ${i})">

            ${t.pdf ? `<a class="pdf-link" href="${t.pdf}" target="_blank">📄 Ver PDF</a>` : ""}
        `;

        lista.appendChild(li);
    });
}

function completar(i) {
    tareas[i].estado = "completada";
    guardar();
    mostrar();
}

function posponer(i) {
    let nuevaFecha = prompt("Nueva fecha (YYYY-MM-DD):");
    if (nuevaFecha) {
        tareas[i].fecha = nuevaFecha;
        guardar();
        mostrar();
    }
}

function eliminar(i) {
    tareas.splice(i, 1);
    guardar();
    mostrar();
}

function subirPDF(event, i) {
    let archivo = event.target.files[0];
    if (archivo) {
        let url = URL.createObjectURL(archivo);
        tareas[i].pdf = url;
        guardar();
        mostrar();
    }
}

function filtrar(tipo) {
    filtroActual = tipo;
    mostrar();
}

function buscarTarea() {
    let input = document.getElementById("buscador").value.toLowerCase();
    let lista = document.getElementById("lista").getElementsByTagName("li");

    for (let i = 0; i < lista.length; i++) {
        let txt = lista[i].textContent.toLowerCase();
        lista[i].style.display = txt.includes(input) ? "" : "none";
    }
}

function modoOscuro() {
    document.body.classList.toggle("dark");
}

function guardar() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargar() {
    let data = localStorage.getItem("tareas");
    if (data) tareas = JSON.parse(data);
}

cargar();
mostrar();