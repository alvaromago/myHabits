let habitos = [];
const habitList = document.getElementById("habit-list");
const form = document.getElementById("habit-form");
const savedHabits = localStorage.getItem("habitos");
if (savedHabits) {
	habitos = JSON.parse(savedHabits);
	renderHabitos();
}

function renderHabitos() {
	habitList.innerHTML = "";

	habitos.forEach((habito) => {
		const li = document.createElement("li");

		const nombre = document.createElement("span");
		nombre.textContent = habito.nombre;

		const boton = document.createElement("button");

		const hoy = getHoy();
		if (habito.historial.includes(hoy)) {
			boton.textContent = "Hecho ✔";
		} else {
			boton.textContent = "Hecho hoy";
		}

		boton.addEventListener("click", () => {
			toggleHabitoHoy(habito);
			renderHabitos();
			saveHabits();
		});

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
	saveHabits();
	form.reset();
	console.log(habitos);
});

function getHoy() {
	return new Date().toISOString().split("T")[0];
}

function toggleHabitoHoy(habito) {
	const hoy = getHoy();

	if (habito.historial.includes(hoy)) {
		habito.historial = habito.historial.filter((fecha) => fecha !== hoy);
	} else {
		habito.historial.push(hoy);
	}
}

function saveHabits() {
	localStorage.setItem("habitos", JSON.stringify(habitos));
}
