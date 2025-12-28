// Constantes
const TARGET_DATE = new Date('January 1, 2026 00:00:00').getTime();
const FESTIVE_EMOJIS = ['🎉', '🎊', '✨', '🥂', '🎆', '🌟', '🎇', '💫', '🪩', '🍾'];
const CONFETTI_COLORS = ['#d4af37', '#f4e4bc', '#b8960c', '#ffd700', '#fff8dc'];

// Fondo de estrellas
function createStars() {
  const starsContainer = document.getElementById('stars');
  const numberOfStars = 100;

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    // Creamos estilos en línea
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = 2 + Math.random() * 2 + 's';

    // Agregamos las estrellas como hijos de starsContainer
    starsContainer.appendChild(star);
  }
}

// Cuenta regresiva
function updateCountdown() {
  const now = new Date().getTime();
  const distance = TARGET_DATE - now;

  if (distance < 0) {
    // ¡Ya es 2026!
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';

    // Celebración automática
    triggerCelebration();
    return;
  }

  // Obtenemos los datos para mostrarlos en pantalla
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Los agregamos en pantalla
  // Utilizamos textContent ya que solo queremos insertar texto
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Celebración con emojis jeje
function createEmoji() {
  const container = document.getElementById('celebration');
  const emoji = document.createElement('div');
  emoji.className = 'emoji';
  emoji.textContent = FESTIVE_EMOJIS[Math.floor(Math.random() * FESTIVE_EMOJIS.length)];
  emoji.style.left = Math.random() * 100 + '%';
  emoji.style.fontSize = 1.5 + Math.random() * 2 + 'rem';
  emoji.style.animationDuration = 3 + Math.random() * 2 + 's';
  container.appendChild(emoji);

  // Eliminar el elemento después de la animación
  setTimeout(() => emoji.remove(), 5000);
}

function createConfetti() {
  const container = document.getElementById('celebration');
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.style.left = Math.random() * 100 + '%';
  confetti.style.backgroundColor = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
  confetti.style.width = 5 + Math.random() * 10 + 'px';
  confetti.style.height = 5 + Math.random() * 10 + 'px';
  confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
  confetti.style.animationDuration = 2 + Math.random() * 2 + 's';
  container.appendChild(confetti);

  setTimeout(() => confetti.remove(), 4000);
}

function triggerCelebration() {
  // Crear explosión de emojis y confeti
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      createEmoji();
      createConfetti();
      createConfetti();
    }, i * 100);
  }
}

// Realizar el envió del deseo. Importante que la función sea async
async function sendWish(e) {
  // Prevenimos que el submit del formulario autorefresque la página
  e?.preventDefault();

  // Obtenemos elementos
  const wishInput = document.getElementById('wishInput');
  const wishButton = document.getElementById('wishButton');
  const aiResponse = document.getElementById('aiResponse');
  const aiResponseText = document.getElementById('aiResponseText');
  const wish = wishInput.value.trim();

  if (!wish) {
    alert('Por favor, escribe tu deseo para el nuevo año ✨');
    return;
  }

  // Estado de carga
  wishButton.disabled = true;
  wishButton.innerHTML = '<span class="loading"></span>Consultando las estrellas...';
  aiResponse.classList.remove('visible');

  try {
    const response = await fetch('https://new-year-2025-claude-hono.vercel.app/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `Hola. Eres un poeta y guía espiritual que da mensajes inspiradores para el Año Nuevo 2026.

          El usuario ha compartido su deseo o intención para el nuevo año. Tu trabajo es:
          1. Responder con un mensaje corto (2-3 oraciones máximo), poético y motivacional
          2. Hacer referencia sutil a su deseo específico
          3. Usar un tono cálido y católico
          4. Puedes incluir una metáfora relacionada con los nuevos comienzos

          El deseo del usuario es: "${wish}"

          Responde solo con el mensaje inspirador, sin explicaciones adicionales, por favor.`,
      }),
    });

    const data = await response.json();
    const aiMessage = data.content[0].text;

    // Mostrar respuesta
    aiResponseText.textContent = `"${aiMessage}"`;
    aiResponse.classList.add('visible');

    // ¡Celebración!
    triggerCelebration();
  } catch (error) {
    console.error('Error:', error);
    // Mensaje de respaldo si hay error con la API
    const fallbackMessages = [
      'Que las estrellas iluminen cada paso de tu camino en este nuevo año. Tu deseo ha sido escuchado por las estrellas.',
      'El 2026 abre sus puertas con infinitas posibilidades. Tu intención es la llave que las abrirá.',
      'Como el primer rayo de sol del año nuevo, tu deseo brilla con la promesa de lo que está por venir.',
    ];
    const randomMessage = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];

    aiResponseText.textContent = `"${randomMessage}"`;
    aiResponse.classList.add('visible');

    // Celebración de todas formas
    triggerCelebration();
  }

  // Restaurar botón
  wishButton.disabled = false;
  wishButton.innerHTML = 'Enviar mi deseo ✨';
}

// Inicializamos el código esperando a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {
  createStars();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const formWish = document.getElementById('form-wish');
  formWish?.addEventListener('submit', sendWish);

  // Permitir enviar con Enter (pero Shift + Enter para nueva línea)
  document.getElementById('wishInput').addEventListener('keydown', async function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      await sendWish();
    }
  });
});
