function crearMensaje(numero) {
	let mensaje = '';

	if (numero % 3 === 0) mensaje += 'Fizz';
	if (numero % 5 === 0) mensaje += 'Buzz';

	return mensaje || numero;
}

Array.from({ length: 30 }, (_, indice) => indice + 1).forEach((numero) => {
	console.log(crearMensaje(numero));
});
   