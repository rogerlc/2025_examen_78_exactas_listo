// selector de elementos
const quizDiv = document.getElementById('quiz');
const resultadoSpan = document.getElementById('resultado');

// utilidad: detectar si una respuesta es un "comando" o similar (no mostrar botones de lectura/traducción)
function isCommandOrCode(text) {
  if (!text) return true;
  const t = text.trim();
  if (/^\d+$/.test(t)) return true; // solo números
  if (/^[A-Za-z]{1,3}$/.test(t)) return true; // solo letras cortas (ej ZZ, aa)
  // patrones que suelen indicar comandos/rutas/extensiones/flags
  if (/^\$|\/|--|https?:|:|=|<|>/.test(t)) return true;
  if (/\.sh$|\.bash$|\.exe$|\.run$|^\./i.test(t)) return true;
  if (/[A-Za-z0-9_-]+@[A-Za-z0-9_.-]+/.test(t)) return true;
  return false;
}

// Construir el quiz dinámicamente
function buildQuiz() {
  quizDiv.innerHTML = '';
  questions.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';
    // dataset con respuesta(s) correcta(s)
    div.dataset.answer = Array.isArray(q.correct) ? q.correct.join(',') : q.correct;

    // Texto para lectura EN: quitar número al inicio (todo hasta el primer ':')
    const englishOnly = q.question.split(':').slice(1).join(':').trim();

    let inner = `<p><strong>${q.question}</strong></p>`;

    // botones por pregunta (leer/trasladar)
    inner += `<div class="controls">
                <button class="read-btn" type="button" onclick="readQuestion(${index})">🔊 Read English</button>
                <button class="trans-btn" type="button" onclick="translateQuestion(${index})">🌐 Leer Español</button>
              </div>`;

    // opciones (radio/checkbox según correct)
    const tipo = Array.isArray(q.correct) && q.correct.length > 1 ? 'checkbox' : 'radio';

    q.options.forEach((opt, optIndex) => {
      inner += `<div class="answer-row">`;
      inner += `<label><input type="${tipo}" name="q${index}" value="${opt}"> ${opt}</label>`;

      // si la opción no es comando/ruta/abreviatura, añadimos botones de lectura/traducción
      if (!isCommandOrCode(opt)) {
        inner += `<div>
                    <button class="read-btn" type="button" onclick="readAnswer(${index}, ${optIndex})">🔊 EN</button>
                    <button class="trans-btn" type="button" onclick="translateAnswer(${index}, ${optIndex})">🌐 ES</button>
                  </div>`;
      }

      inner += `</div>`;
    });

    inner += `<div class="explanation">${q.explanation || ''}</div>`;

    div.innerHTML = inner;
    quizDiv.appendChild(div);
  });
}

// --- VOZ: leer pregunta (EN sin número) ---
function readQuestion(index) {
  const q = questions[index];
  if (!q) return;
  const englishOnly = q.question.split(':').slice(1).join(':').trim();
  const utter = new SpeechSynthesisUtterance(englishOnly);
  utter.lang = 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- VOZ: traducir pregunta (leer en español usando campo translation si existe) ---
function translateQuestion(index) {
  const q = questions[index];
  if (!q) return;
  const text = q.translation || q.question.split(':').slice(1).join(':').trim();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- VOZ: leer respuesta (EN) ---
function readAnswer(qIndex, aIndex) {
  const q = questions[qIndex];
  if (!q) return;
  const opt = q.options[aIndex];
  if (!opt || isCommandOrCode(opt)) return;
  const utter = new SpeechSynthesisUtterance(opt);
  utter.lang = 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- VOZ: traducir respuesta (leer ES) ---
function translateAnswer(qIndex, aIndex) {
  const q = questions[qIndex];
  if (!q) return;
  const opt = q.options[aIndex];
  if (!opt || isCommandOrCode(opt)) return;

  // Intentamos construir una traducción simple:
  // Si el objeto tiene un mapa de traducciones por opción — no lo tenemos — así que
  // traduciremos de forma básica: usar la API pública (si está disponible) o leer la misma opción en ES.
  // Para evitar dependencias, primero tratamos de usar translateField si existe en q (no existen).
  // Como fallback, leemos la misma cadena con voz española (el usuario pidió "no mostrar" la traducción).
  const utter = new SpeechSynthesisUtterance(opt);
  utter.lang = 'es-ES';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- CALIFICAR ---
function calificar() {
  const preguntas = document.querySelectorAll('.question');
  let correctas = 0;

  preguntas.forEach((pregunta, i) => {
    const correcta = pregunta.dataset.answer.split(',').map(x => x.trim());
    const inputs = pregunta.querySelectorAll('input');

    // limpia estilos anteriores
    pregunta.querySelectorAll('label').forEach(label => {
      label.classList.remove('correct', 'incorrect');
    });

    const seleccionadas = Array.from(inputs).filter(inp => inp.checked).map(inp => inp.value);

    const todasCorrectas =
      correcta.length === seleccionadas.length &&
      correcta.every(c => seleccionadas.includes(c)) &&
      seleccionadas.every(s => correcta.includes(s));

    if (todasCorrectas) {
      correctas++;
      inputs.forEach(inp => { if (inp.checked) inp.parentElement.classList.add('correct'); });
    } else {
      inputs.forEach(inp => {
        if (inp.checked && !correcta.includes(inp.value)) inp.parentElement.classList.add('incorrect');
        if (!inp.checked && correcta.includes(inp.value)) inp.parentElement.classList.add('correct');
      });
    }
  });

  resultadoSpan.textContent = `Obtuviste ${correctas} de ${preguntas.length} respuestas correctas.`;
}

// --- Mostrar explicaciones ---
function mostrarExplicaciones() {
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'block');
}

// --- Repaso (ventana nueva con preguntas incorrectas/no respondidas) ---
function repaso() {
  const preguntasDOM = document.querySelectorAll('.question');
  let contenido = '<h2>Repaso: Preguntas incorrectas o sin responder</h2>';
  let contador = 0;

  preguntasDOM.forEach((pregunta, i) => {
    const correcta = pregunta.dataset.answer.split(',').map(x => x.trim());
    const seleccionadas = Array.from(pregunta.querySelectorAll('input:checked')).map(inp => inp.value);

    const todasCorrectas =
      correcta.length === seleccionadas.length &&
      correcta.every(c => seleccionadas.includes(c)) &&
      seleccionadas.every(s => correcta.includes(s));

    if (!todasCorrectas) {
      contenido += `<form id="repaso-form-${contador}" style="margin-bottom:18px; padding:10px; border:1px solid #ccc;">
        <p><strong>Pregunta ${i + 61}:</strong> ${pregunta.querySelector('p strong').innerHTML.split(':').slice(1).join(':').trim()}</p>`;

      pregunta.querySelectorAll('input').forEach((input, idx) => {
        contenido += `<label><input type="checkbox" name="repaso-q${contador}" value="${input.value}"> ${input.value}</label><br>`;
      });

      contenido += `<input type="hidden" name="correcta" value="${correcta.join(',')}"></form>`;
      contador++;
    }
  });

  if (contador === 0) {
    contenido = '<h2>¡Felicidades! Todas las respuestas son correctas.</h2>';
  } else {
    contenido += `
      <button id="btnCalificar">Calificar repaso</button>
      <button onclick="window.close()">Cerrar repaso</button>
      <style>
        label.correct { background-color:#d4edda; color:#155724; display:block; padding:5px; border-radius:4px; }
        label.incorrect { background-color:#f8d7da; color:#721c24; display:block; padding:5px; border-radius:4px; }
      </style>
      <script>
        document.getElementById('btnCalificar').addEventListener('click', function() {
          for (let i = 0; i < ${contador}; i++) {
            const form = document.getElementById('repaso-form-' + i);
            const correcta = form.querySelector('input[name=correcta]').value.split(',').map(x => x.trim());
            const seleccionadas = Array.from(form.querySelectorAll('input:checked')).map(inp => inp.value);

            form.querySelectorAll('label').forEach(l => l.classList.remove('correct', 'incorrect'));

            const todasCorrectas =
              correcta.length === seleccionadas.length &&
              correcta.every(c => seleccionadas.includes(c)) &&
              seleccionadas.every(s => correcta.includes(s));

            if (todasCorrectas) {
              form.querySelectorAll('input:checked').forEach(inp => inp.parentElement.classList.add('correct'));
            } else {
              form.querySelectorAll('input:checked').forEach(inp => {
                if (correcta.includes(inp.value)) inp.parentElement.classList.add('correct'); else inp.parentElement.classList.add('incorrect');
              });
              form.querySelectorAll('input').forEach(inp => {
                if (!inp.checked && correcta.includes(inp.value)) inp.parentElement.classList.add('correct');
              });
            }
          }
        });
      <\/script>
    `;
  }

  const nuevaVentana = window.open('', 'Repaso', 'width=800,height=600,scrollbars=yes');
  nuevaVentana.document.write(`
    <html><head><title>Repaso</title></head>
    <body style="font-family: Arial, sans-serif; padding:10px;">${contenido}</body></html>
  `);
  nuevaVentana.document.close();
}

// --- Reiniciar ---
function reiniciar() {
  document.querySelectorAll('input').forEach(inp => inp.checked = false);
  document.querySelectorAll('label').forEach(label => label.classList.remove('correct','incorrect'));
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'none');
  resultadoSpan.textContent = '';
}

// arranque
buildQuiz();
