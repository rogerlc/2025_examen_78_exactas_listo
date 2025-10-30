// --- Construcción dinámica del examen (estilo 1_10) ---
window.onload = function () {
  const quizDiv = document.getElementById('quiz');

  preguntas.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.dataset.answer = Array.isArray(q.correct) ? q.correct.join(',') : q.correct;

    // título con número (se muestra) y texto original
    let html = `<p><span class="num">${index + 71}.</span> <span class="qtext">${q.question}</span></p>`;

    // Botones de voz para la pregunta (EN lee sin número, ES lee translation)
    html += `<div class="controls">
               <button class="read-btn" type="button" onclick="readQuestion(${index})">🔊 Read English</button>
               <button class="trans-btn" type="button" onclick="translateQuestion(${index})">🌐 Translate to Spanish</button>
             </div>`;

    const tipo = Array.isArray(q.correct) && q.correct.length > 1 ? 'checkbox' : 'radio';

    // Opciones (solo texto, sin botones de voz)
    q.options.forEach((opt) => {
      html += `<div class="answer-row"><label><input type="${tipo}" name="q${index}" value="${opt}"> ${opt}</label></div>`;
    });

    html += `<div class="explanation">${q.explanation || ''}</div>`;
    div.innerHTML = html;
    quizDiv.appendChild(div);
  });
};

// --- Lectura de pregunta (EN) sin número ---
function readQuestion(index) {
  const q = preguntas[index];
  if (!q) return;
  const englishOnly = q.question.split(':').slice(1).join(':').trim() || q.question;
  const utter = new SpeechSynthesisUtterance(englishOnly);
  utter.lang = 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- Traducción (leer en ES) de la pregunta (usa campo translation si existe) ---
function translateQuestion(index) {
  const q = preguntas[index];
  if (!q) return;
  const texto = q.translation || q.question.split(':').slice(1).join(':').trim() || q.question;
  const utter = new SpeechSynthesisUtterance(texto);
  utter.lang = 'es-ES';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// --- Calificar ---
function calificar() {
  let correctas = 0;
  const preguntasDOM = document.querySelectorAll('.question');

  preguntasDOM.forEach((pregunta, i) => {
    const correcta = pregunta.dataset.answer.split(',').map(c => c.trim());
    const inputs = pregunta.querySelectorAll('input');

    // limpiar estilos previos
    pregunta.querySelectorAll('label').forEach(label => {
      label.classList.remove('correct', 'incorrect');
    });

    const seleccionadas = Array.from(inputs).filter(input => input.checked).map(input => input.value);

    const todasCorrectas =
      correcta.length === seleccionadas.length &&
      correcta.every(c => seleccionadas.includes(c)) &&
      seleccionadas.every(s => correcta.includes(s));

    if (todasCorrectas) {
      correctas++;
      inputs.forEach(input => { if (input.checked) input.parentElement.classList.add('correct'); });
    } else {
      inputs.forEach(input => {
        if (input.checked && !correcta.includes(input.value)) input.parentElement.classList.add('incorrect');
        if (!input.checked && correcta.includes(input.value)) {
          const lbl = Array.from(pregunta.querySelectorAll('label')).find(l => l.innerText.trim().endsWith(input.value));
          if (lbl) lbl.classList.add('correct');
        }
      });
    }
  });

  document.getElementById('resultado').textContent = `Obtuviste ${correctas} de ${preguntasDOM.length} respuestas correctas.`;
}

// --- Mostrar explicaciones ---
function mostrarExplicaciones() {
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'block');
}

// --- Repaso ---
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
      const questionText = pregunta.querySelector('.qtext').innerHTML;
      const englishOnly = questionText.split(':').slice(1).join(':').trim() || questionText;

      contenido += `<form id="repaso-form-${contador}" style="margin-bottom:20px; padding:10px; border:1px solid #ccc;">
        <p><strong>Pregunta ${i + 71}:</strong> ${englishOnly}</p>`;

      pregunta.querySelectorAll('input').forEach(input => {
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
        label.correct { background-color: #d4edda; color: #155724; display:block; padding:5px; border-radius:4px; }
        label.incorrect { background-color: #f8d7da; color: #721c24; display:block; padding:5px; border-radius:4px; }
      </style>
      <script>
        document.getElementById('btnCalificar').addEventListener('click', function () {
          for (let i = 0; i < ${contador}; i++) {
            const form = document.getElementById('repaso-form-' + i);
            const correcta = form.querySelector('input[name=correcta]').value.split(',').map(x => x.trim());
            const seleccionadas = Array.from(form.querySelectorAll('input:checked')).map(inp => inp.value);

            form.querySelectorAll('label').forEach(l => l.classList.remove('correct','incorrect'));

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
    <body style="font-family: Arial, sans-serif; padding: 10px;">
      ${contenido}
    </body></html>
  `);
  nuevaVentana.document.close();
}

// --- Reiniciar ---
function reiniciar() {
  document.querySelectorAll('input').forEach(inp => inp.checked = false);
  document.querySelectorAll('label').forEach(lbl => lbl.classList.remove('correct','incorrect'));
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'none');
  document.getElementById('resultado').textContent = '';
}
