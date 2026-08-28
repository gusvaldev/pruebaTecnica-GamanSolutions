function validarMensaje(instruccion1, instruccion2, mensaje) {
  let mensajeSize = mensaje.length;
  let instruccion1Size = instruccion1.length;
  let instruccion2Size = instruccion2.length;

  const caracteresPermitidos =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let punteroIzquierda = 0;
  let punteroDerecha = 1;

  if (mensajeSize < 3 || mensajeSize > 5000)
    return "El mensaje debe de tener de 3 a 5000 caracteres";

  if (instruccion1Size < 2 || instruccion1Size > 50)
    return "La instruccion 1 debe de tener de 2 a 50 caracteres";

  if (instruccion2Size < 2 || instruccion2Size > 50)
    return "La instruccion 2 debe de tener de 2 a 50 caracteres";

  console.log(mensaje[punteroIzquierda]);
  console.log(mensaje[punteroDerecha]);

  while (punteroDerecha < mensaje.length) {
    if (
      !caracteresPermitidos.includes(
        mensaje[punteroIzquierda] ||
          !caracteresPermitidos.includes(mensaje[punteroDerecha]),
      )
    ) {
      return "Caracter no permitido";
    }

    if (mensaje[punteroIzquierda] == mensaje[punteroDerecha]) {
      mensaje =
        mensaje.slice(0, punteroDerecha) + mensaje.slice(punteroDerecha + 1);
      console.log(mensaje);
    } else {
      punteroDerecha++;
      punteroIzquierda++;
    }
  }

  if (mensaje.includes(instruccion1) || mensaje.includes(instruccion2)) {
    return "SI";
  }

  return "NO";
}

console.log(validarMensaje("hola", "queee", "quetalbuuenaaastaarardessss"));

///////////////////////////////////////////////////////////////////////////////////

function encontrarGanador(rondas, puntaje) {
  let informacionRondas = {};
  let ganador;
  let mayorDiferencia = 0;
  if (rondas > 10000 || rondas < 1) return "Rondas no validas";

  console.log(rondas);

  for (let i = 0; i < rondas; i++) {
    let puntajeLimpio = puntaje[i].split(" ").map(Number);
    informacionRondas[`Ronda ${i + 1}`] = {
      PuntajeJugador1: puntajeLimpio[0],
      PuntajeJugador2: puntajeLimpio[1],
      Lider: puntajeLimpio[0] > puntajeLimpio[1] ? "Jugador 1" : "Jugador 2",
      Diferencia: Math.abs(puntajeLimpio[0] - puntajeLimpio[1]),
    };
  }

  for (let ronda in informacionRondas) {
    if (informacionRondas[ronda].Diferencia > mayorDiferencia) {
      mayorDiferencia = informacionRondas[ronda].Diferencia;
      ganador = informacionRondas[ronda].Lider;
    }
  }

  return `${ganador}, ${mayorDiferencia}`;
}

console.log(
  encontrarGanador(5, ["200 20", "500 30", "10 200", "50 30", "5 20"]),
);
