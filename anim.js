// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Swing Lynn de Twin Cabin", time: 15 },
  { text: "Hey there little honey won't you groove", time: 46 },
  { text: "I've been trying all night to dance with you", time: 51 },
  { text: "Hey there little lonely won't you stay", time: 58 },
  { text: "I said: I would rather die than feel this pain", time: 64},
  { text: "You said: I know I feel very much the same", time: 69 },
  { text: "But I am afraid that I don't know", time: 75 },
  { text: "Awkwardly in haze", time: 86 },
  { text: "To this little tune", time: 89 },
  { text: "It goes", time: 94 },
  { text: "I said", time: 117 },
  { text: "Hey there little honey won't you groove", time: 117 },
  { text: "I've been trying all night to dance with you", time: 121 },
  { text: "I said: Hey there little lonely won't you stay", time: 127 },
  { text: "I said: I would rather die than feel this pain", time: 133 },
  { text: "Then you said: I know I feel very much the same", time: 138 },
  { text: "But I am afraid that I don't know", time: 144 },
  { text: "Awkwardly in haze", time: 155 },
  { text: "To our little tune", time: 158 },
  { text: "It goes", time: 162 },
  { text: "La letra no tiene nada que ver ", time: 168 },
  { text: "pero no se que musica te gusta tons jajaa", time: 172 },
  { text: "Por cierto, si llegaste hasta aca", time: 175 },
  { text: "Gracias por ser mi amiga", time: 168 },
  { text: "aunque no llevemos ni un año de amistad ", time: 179 },
  { text: "igual se agradece y se te quierejajaja", time: 183 },
  { text: "y perdon por no darte nada para tu cumpleaños :<", time: 187 },
  { text: "But, i am dont have money.", time: 191 },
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