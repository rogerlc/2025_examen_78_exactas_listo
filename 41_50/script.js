window.onload = function () {
  const quizDiv = document.getElementById('quiz');

  questions.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.dataset.answer = Array.isArray(q.correct) ? q.correct.join(',') : q.correct;

    let html = `<p><span class="num">${index + 41}.</span> <span class="qtext">${q.question}</span></p>`;

    // Botones de voz
    html += `<div class="controls">
               <button class="read-btn" type="button" onclick="readQuestion(${index})">🔊 Read English</button>
               <button class="trans-btn" type="button" onclick="translateQuestion(${index})">🌐 Translate to Spanish</button>
             </div>`;

    // Determinar tipo de input
    const tipo = Array.isArray(q.correct) && q.correct.length > 1 ? 'checkbox' : 'radio';

    q.options.forEach((opt) => {
      html += `<label><input type="${tipo}" name="q${index + 1}" value="${opt}"> ${opt}</label><br>`;
    });

    html += `<div class="explanation">${q.explanation}</div>`;
    div.innerHTML = html;
    quizDiv.appendChild(div);
  });
};

// ---- FUNCIONES DE VOZ ----
function readQuestion(index) {
  const pregunta = document.querySelectorAll('.question')[index];
  if (!pregunta) return;
  const texto = pregunta.querySelector('.qtext').innerText.trim();
  const utter = new SpeechSynthesisUtterance(texto);
  utter.lang = 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

function translateQuestion(index) {
  const pregunta = document.querySelectorAll('.question')[index];
  if (!pregunta) return;
  const texto = pregunta.querySelector('.qtext').innerText.trim();
  const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(texto) + '&langpair=en|es';

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const traduccion = data?.responseData?.translatedText || 'No se pudo traducir.';
      const utter = new SpeechSynthesisUtterance(traduccion);
      utter.lang = 'es-MX';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    })
    .catch(() => {
      const utter = new SpeechSynthesisUtterance('No se pudo traducir la pregunta.');
      utter.lang = 'es-MX';
      window.speechSynthesis.speak(utter);
    });
}

// ---- CALIFICAR ----
function calificar() {
  let correctas = 0;
  const preguntasDOM = document.querySelectorAll('.question');

  preguntasDOM.forEach(pregunta => {
    const correcta = pregunta.dataset.answer.split(',').map(c => c.trim());
    const inputs = pregunta.querySelectorAll('input');

    inputs.forEach(input => input.parentElement.classList.remove('correct', 'incorrect'));

    const seleccionadas = Array.from(inputs).filter(i => i.checked).map(i => i.value);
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
        if (!input.checked && correcta.includes(input.value)) input.parentElement.classList.add('correct');
      });
    }
  });

  document.getElementById('resultado').textContent = `Obtuviste ${correctas} de ${preguntasDOM.length} respuestas correctas.`;
}

function mostrarExplicaciones() {
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'block');
}

function reiniciar() {
  document.querySelectorAll('input').forEach(input => input.checked = false);
  document.querySelectorAll('label').forEach(label => label.classList.remove('correct', 'incorrect'));
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'none');
  document.getElementById('resultado').textContent = '';
}
