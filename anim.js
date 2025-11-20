// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Hoy te busqué en la rima que duerme", time: 30 },
  { text: "Con todas las palabras", time: 37 },
  { text: "Si algo callé, es porque entendí todo", time: 43 },
  { text: "Menos la distancia", time: 50 },
  { text: "Desordené átomos tuyos para hacerte aparecer", time: 57 },
  { text: "Un día más, un día más", time: 1:04 },
  { text: "Arriba el sol, abajo el reflejo", time: 1:12 },
  { text: "Ve cómo estalla mi alma", time: 1:33 },
  { text: "Ya estás aquí y el paso que dimos", time: 1:40 },
  { text: "Es causa y es efecto", time: 1:47 },
  { text: "Cruza el amor, yo cruzaré los dedos", time: 1:54 },
  { text: "Y gracias por venir, gracias por venir", time: 2:01 },
  { text: "Adorable puente se ha creado entre los dos", time: 2:08 },
  { text: "Cruza el amor, yo cruzaré los dedos", time: 2:16 },
  { text: "Y gracias por venir, gracias por venir", time: 2:23 },
  { text: "Adorable puente", time: 2:31 },
  { text: "Cruza el amor, cruza el amor por el puente", time: 3:10 },
  { text: "Usa el amor, usa el amor como un puente", time: 3:17 },
  ,
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);