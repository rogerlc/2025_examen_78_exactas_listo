function calificar() {
  let correctas = 0;
  let total = document.querySelectorAll('.question').length;

  document.querySelectorAll('.question').forEach(pregunta => {
    const correcta = pregunta.dataset.answer.split(',').map(c => c.trim());
    const inputs = pregunta.querySelectorAll('input');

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
      inputs.forEach(input => {
        if (input.checked) input.parentElement.classList.add('correct');
      });
    } else {
      inputs.forEach(input => {
        if (input.checked && !correcta.includes(input.value)) {
          input.parentElement.classList.add('incorrect');
        }
        if (!input.checked && correcta.includes(input.value)) {
          input.parentElement.classList.add('correct');
        }
      });
    }
  });

  const resultado = document.getElementById('resultado');
  resultado.textContent = `Obtuviste ${correctas} de ${total} respuestas correctas.`;
}

function mostrarExplicaciones() {
  document.querySelectorAll('.explanation').forEach(exp => {
    exp.style.display = 'block';
  });
}

function repaso() {
  const preguntas = document.querySelectorAll('.question');
  let contenido = '<h2>Repaso: Preguntas incorrectas o sin responder</h2>';
  let contador = 0;

  preguntas.forEach((pregunta, i) => {
    const correcta = pregunta.dataset.answer.split(',').map(x => x.trim());
    const seleccionadas = Array.from(pregunta.querySelectorAll('input:checked')).map(input => input.value);

    const todasCorrectas =
      correcta.length === seleccionadas.length &&
      correcta.every(c => seleccionadas.includes(c)) &&
      seleccionadas.every(s => correcta.includes(s));

    if (!todasCorrectas) {
      contenido += `<form id="repaso-form-${contador}" style="margin-bottom:20px; padding:10px; border:1px solid #ccc;">   
        <p><strong>Pregunta ${i + 1}:</strong> ${pregunta.querySelector('.qtext').innerHTML}</p>`;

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
      <button onclick="window.close()">Cerrar repaso</button>`;
  }

  const nuevaVentana = window.open('', 'Repaso', 'width=700,height=600,scrollbars=yes');
  nuevaVentana.document.write(`<html><head><title>Repaso</title></head><body>${contenido}</body></html>`);
  nuevaVentana.document.close();
}

function reiniciar() {
  document.querySelectorAll('input').forEach(input => input.checked = false);
  document.querySelectorAll('label').forEach(label => label.classList.remove('correct', 'incorrect'));
  document.querySelectorAll('.explanation').forEach(exp => exp.style.display = 'none');
  document.getElementById('resultado').textContent = '';
}

// ---- FUNCIONES DE LECTURA ----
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

// ---- FUNCIONES DE LECTURA PARA RESPUESTAS ----
function readAnswer(qIndex, aIndex) {
  const pregunta = document.querySelectorAll('.question')[qIndex];
  if (!pregunta) return;

  const opt = pregunta.querySelectorAll('label')[aIndex];
  if (!opt) return;

  const texto = opt.innerText.trim();
  const utter = new SpeechSynthesisUtterance(texto);
  utter.lang = 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

function translateAnswer(qIndex, aIndex) {
  const pregunta = document.querySelectorAll('.question')[qIndex];
  if (!pregunta) return;

  const opt = pregunta.querySelectorAll('label')[aIndex];
  if (!opt) return;

  const texto = opt.innerText.trim();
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
      const utter = new SpeechSynthesisUtterance('No se pudo traducir la respuesta.');
      utter.lang = 'es-MX';
      window.speechSynthesis.speak(utter);
    });
}
