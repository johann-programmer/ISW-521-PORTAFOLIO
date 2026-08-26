const cantidadNotas = 5;
const notas = [];

function obtenerClasificacion(nota) {
	if (nota >= 90) return 'A';
	if (nota >= 80) return 'B';
	if (nota >= 70) return 'C';
	if (nota >= 60) return 'D';
	return 'F';
}

for (let numeroNota = 0; numeroNota < cantidadNotas; numeroNota++) {
	const notaIngresada = Number(
		prompt(`Escribe la calificación ${numeroNota + 1} (0 a 100):`)
	);

	notas.push(notaIngresada);
	const clasificacion = obtenerClasificacion(notaIngresada);

	console.log(
		`Calificación ${numeroNota + 1}: ${notaIngresada} | Letra: ${clasificacion}`
	);
}

const totalNotas = notas.reduce((total, nota) => total + nota, 0);
const promedioFinal = totalNotas / notas.length;

console.log(`Promedio final: ${promedioFinal.toFixed(2)}`);
