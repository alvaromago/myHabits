let habitos = [];
const habitList = document.getElementById("habit-list");
const form = document.getElementById("habit-form");

function renderHabitos() {
	habitList.innerHTML = "";

	habitos.forEach((habito) => {
		const li = document.createElement("li");

		const nombre = document.createElement("span");
		nombre.textContent = habito.nombre;

		const boton = document.createElement("button");
		boton.textContent = "Hecho hoy";

		li.appendChild(nombre);
		li.appendChild(boton);
		habitList.appendChild(li);
	});
}

form.addEventListener("submit", (e) => {
	e.preventDefault();
	const nuevoHabito = {
		id: Date.now(),
		nombre: e.target.elements["nombre"].value,
		historial: [],
	};

	habitos.push(nuevoHabito);
	renderHabitos();
	form.reset();
	console.log(habitos);
});
