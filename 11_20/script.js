window.onload = function () {
  const quizDiv = document.getElementById('quiz');

  preguntas.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.dataset.answer = Array.isArray(q.correct) ? q.correct.join(',') : q.correct;

    let html = `<p class="english">${q.question}</p>`;
    html += `<p class="spanish" style="display:none">${q.question_es || q.question}</p>`;

    const tipo = Array.isArray(q.correct) && q.correct.length > 1 ? 'checkbox' : 'radio';

    q.options.forEach(opt => {
      html += `<label>
        <input type="${tipo}" name="q${index + 1}" value="${opt}"> ${opt}
      </label><br>`;
    });

    html += `<div class="question-buttons">
      <button onclick="leerPregunta(this, 'en')">Read English</button>
      <button onclick="leerPregunta(this, 'es')">Leer Español</button>
    </div>`;

    html += `<div class="explanation">${q.explanation}</div>`;
    div.innerHTML = html;
    quizDiv.appendChild(div);
  });
};

// Función de lectura
function leerPregunta(btn, lang) {
  const p = btn.closest('.question').querySelector(lang === 'en' ? '.english' : '.spanish');
  const utterance = new SpeechSynthesisUtterance(p.textContent);
  utterance.lang = lang === 'en' ? 'en-US' : 'es-ES';
  speechSynthesis.speak(utterance);
}

function calificar() {
  let correctas = 0;
  const preguntasDOM = document.querySelectorAll('.question');

  preguntasDOM.forEach(pregunta => {
    const correcta = pregunta.dataset.answer.split(',').map(c => c.trim());
    const inputs = pregunta.querySelectorAll('input');

    // Limpia estilos previos
    inputs.forEach(input => input.parentElement.classList.remove('correct', 'incorrect'));

    const seleccionadas = Array.from(inputs).filter(i => i.checked).map(i => i.value);

    const todasCorrectas =
      correcta.length === seleccionadas.length &&
      correcta.every(c => seleccionadas.includes(c)) &&
      seleccionadas.every(s => correcta.includes(s));

    if (todasCorrectas) {
      correctas++;
      inputs.forEach(input => {
        if (input.checked) input.parentElement.classList.add('correct');
      });
    } else {
      inputs.forEach(input => {
        if (input.checked && !correcta.includes(input.value)) input.parentElement.classList.add('incorrect');
        if (!input.checked && correcta.includes(input.value)) input.parentElement.classList.add('correct');
      });
    }
  });

  document.getElementById('resultado').textContent = `Obtuviste ${correctas} de ${preguntasDOM.length} correctas.`;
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
