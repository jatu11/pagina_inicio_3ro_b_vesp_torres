document.addEventListener('DOMContentLoaded', () => {

  // --- 1. TRANSICIÓN SECUENCIAL CADA 2 SEGUNDOS ---
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  const slideIntervalTime = 2000; // 2 segundos

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  let slideTimer = setInterval(nextSlide, slideIntervalTime);

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      clearInterval(slideTimer);
      showSlide(index);
      slideTimer = setInterval(nextSlide, slideIntervalTime);
    });
  });

  // --- 2. FORMULARIO DE RESERVA ---
  const perfumeForm = document.getElementById('perfume-form');
  const btnCatalogo = document.getElementById('btn-catalogo');

  if (perfumeForm) {
    perfumeForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const familia = document.getElementById('familia').value;
      const concentracion = document.getElementById('concentracion').value;
      const tamanoSelect = document.getElementById('tamano');
      const tamanoTexto = tamanoSelect.options[tamanoSelect.selectedIndex].text;
      const precioUnitario = parseFloat(tamanoSelect.options[tamanoSelect.selectedIndex].dataset.price);
      const cantidad = parseInt(document.getElementById('cantidad').value);

      const total = precioUnitario * cantidad;

      alert(
        `¡Excelente elección!\n\n` +
        `Resumen de Selección:\n` +
        `- Familia: ${familia}\n` +
        `- Concentración: ${concentracion}\n` +
        `- Presentación: ${tamanoTexto}\n` +
        `- Cantidad: ${cantidad}\n\n` +
        `Total estimado: $${total} USD`
      );
    });
  }

  if (btnCatalogo) {
    btnCatalogo.addEventListener('click', () => {
      const coleccionesSection = document.getElementById('colecciones');
      if (coleccionesSection) {
        coleccionesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --- 3. CHAT INTERACTIVO ---
  const floatingChat = document.getElementById('floating-chat');
  const chatModal = document.getElementById('chat-modal');
  const closeChat = document.getElementById('close-chat');
  const sendChat = document.getElementById('send-chat');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');
  const chatBadge = document.getElementById('chat-badge');

  if (floatingChat && chatModal) {
    floatingChat.addEventListener('click', () => {
      chatModal.classList.toggle('active');
      if (chatBadge) chatBadge.style.display = 'none';
    });
  }

  if (closeChat) {
    closeChat.addEventListener('click', () => {
      chatModal.classList.remove('active');
    });
  }

  const sendMessage = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    chatInput.value = '';

    setTimeout(() => {
      let botReply = "Con gusto le brindamos información sobre las notas olfativas de nuestros extractos de diseñador.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('chanel')) {
        botReply = "Chanel N°5 destaca por sus notas de Aldehídos, Jazmín de Grasse y Vainilla.";
      } else if (lowerText.includes('dior')) {
        botReply = "Sauvage de Dior combina Bergamota de Reggio di Calabria con especias y Ambroxan.";
      } else if (lowerText.includes('versace')) {
        botReply = "Versace Eros resalta con Menta fresca, Manzana Verde y Haba Tonka.";
      } else if (lowerText.includes('precio')) {
        botReply = "Nuestros precios van desde $20 (15ml) hasta $75 (100ml).";
      }

      appendMessage(botReply, 'bot');
    }, 800);
  };

  const appendMessage = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-message', sender);
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  if (sendChat) sendChat.addEventListener('click', sendMessage);
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

});