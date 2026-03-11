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

		const racha = calcularRacha(habito);

		const info = document.createElement("span");
		info.textContent = `: ${racha} día${racha !== 1 ? "s" : ""}`;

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
		li.appendChild(info);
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

function calcularRacha(habito) {
	const historial = habito.historial;
	if (historial.length === 0) return 0;

	let racha = 0;
	let dia = new Date();

	while (true) {
		const fecha = dia.toISOString().split("T")[0];

		if (historial.includes(fecha)) {
			racha++;
			dia.setDate(dia.getDate() - 1);
		} else {
			break;
		}
	}

	return racha;
}

function saveHabits() {
	localStorage.setItem("habitos", JSON.stringify(habitos));
}
