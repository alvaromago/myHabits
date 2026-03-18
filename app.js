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

		const contenedorDias = document.createElement("div");
		contenedorDias.classList.add("dias-container");

		const dias = getUltimos7Dias();

		boton.addEventListener("click", () => {
			toggleHabitoHoy(habito);
			renderHabitos();
			saveHabits();
		});

		dias.forEach((fecha) => {
			const diaElemento = document.createElement("div");
			diaElemento.classList.add("dia");

			if (habito.historial.includes(fecha)) {
				diaElemento.classList.add("completado");
			}

			diaElemento.textContent = fecha.slice(5);

			diaElemento.addEventListener("click", () => {
				if (habito.historial.includes(fecha)) {
					habito.historial = habito.historial.filter((f) => f !== fecha);
				} else {
					habito.historial.push(fecha);
				}

				saveHabits();
				renderHabitos();
			});

			contenedorDias.appendChild(diaElemento);
		});

		li.appendChild(nombre);
		li.appendChild(info);
		li.appendChild(boton);
		li.appendChild(contenedorDias);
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

function getUltimos7Dias() {
	const dias = [];
	const hoy = new Date();

	for (let i = 0; i < 7; i++) {
		const dia = new Date(hoy);
		dia.setDate(hoy.getDate() - i);

		const fecha = dia.toISOString().split("T")[0];
		dias.push(fecha);
	}

	return dias.reverse();
}
