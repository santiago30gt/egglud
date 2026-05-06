// ============================================
//  EGGLISH - PROFILE PAGE SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. REEMPLAZAR PROGRESS-BARS ANTIGUAS CON ESTRUCTURA CORRECTA ───────────
  // El HTML usa .progress-bar-wrapper > .progress-bar (herencia del diseño).
  // Lo reemplazamos por la estructura final: .progress-track > .progress-fill

  const achievements = [
    { fill: 100,   colorClass: 'fill-yellow', text: '14 / 14' },
    { fill: 86.4,  colorClass: 'fill-blue',   text: '4320 / 5000' },
    { fill: 0,     colorClass: 'fill-blue',   text: '0 / 1' },
    { fill: 40,    colorClass: 'fill-blue',   text: '2 / 5' },
  ];

  const wrappers = document.querySelectorAll('.progress-bar-wrapper');

  wrappers.forEach((wrapper, i) => {
    const data = achievements[i];
    if (!data) return;

    // Limpiar contenido anterior
    wrapper.innerHTML = '';

    // Crear track
    const track = document.createElement('div');
    track.className = 'progress-track';

    // Crear barra de relleno (empieza en 0 para animar)
    const fill = document.createElement('div');
    fill.className = `progress-fill ${data.colorClass}`;
    fill.style.width = '0%';
    track.appendChild(fill);

    // Crear texto de progreso
    const text = document.createElement('span');
    text.className = 'progress-text';
    text.textContent = data.text;

    wrapper.appendChild(track);
    wrapper.appendChild(text);

    // Animar después de un breve delay
    setTimeout(() => {
      fill.style.width = data.fill + '%';
    }, 300 + i * 150);
  });


  // ─── 2. ANIMACIÓN DE ENTRADA PARA LAS TARJETAS DE ESTADÍSTICAS ──────────────
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.4s ease ${i * 100}ms, transform 0.4s ease ${i * 100}ms`;

    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 + i * 100);
  });


  // ─── 3. ANIMACIÓN DE ENTRADA PARA LOS LOGROS ────────────────────────────────
  const achievementItems = document.querySelectorAll('.achievement-item');
  achievementItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-16px)';
    item.style.transition = `opacity 0.45s ease ${200 + i * 120}ms, transform 0.45s ease ${200 + i * 120}ms`;

    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 200 + i * 120);
  });


  // ─── 4. CONTADOR ANIMADO PARA LAS ESTADÍSTICAS ──────────────────────────────
  function animateCounter(el, target, duration = 1200, isText = false) {
    if (isText) return; // Los valores de texto (Plata) no se animan
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current.toLocaleString('es-CO');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statRacha   = document.getElementById('stat-racha');
  const statExp     = document.getElementById('stat-exp');
  const statMedalla = document.getElementById('stat-medallas');

  setTimeout(() => {
    animateCounter(statRacha,   14,   800);
    animateCounter(statExp,     4320, 1200);
    animateCounter(statMedalla, 5,    600);
  }, 200);


  // ─── 5. BOTÓN DE EDITAR AVATAR ──────────────────────────────────────────────
  const editBtn = document.querySelector('.avatar-edit-btn');
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      // Simulación: mostrar mensaje o disparar un input de archivo oculto
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';
      document.body.appendChild(input);

      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const avatar = document.querySelector('.avatar-img');
            avatar.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
        document.body.removeChild(input);
      });

      input.click();
    });
  }


  // ─── 6. HOVER INTERACTIVO EN ITEMS DE AMIGOS ────────────────────────────────
  const friendItems = document.querySelectorAll('.friend-item');
  friendItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.style.borderRadius = '12px';
    item.style.padding = '8px';
    item.style.transition = 'background 0.2s';

    item.addEventListener('mouseenter', () => {
      item.style.background = '#f0f4f8';
    });
    item.addEventListener('mouseleave', () => {
      item.style.background = 'transparent';
    });
  });


  // ─── 7. TOOLTIP EN MEDALLAS ─────────────────────────────────────────────────
  const achievementIcons = document.querySelectorAll('.achievement-icon');
  const tooltipMessages = ['¡Logro completado! 🎉', 'Casi llegas... ⚡', 'Aún sin comenzar 🏅', 'En progreso 🤝'];

  achievementIcons.forEach((icon, i) => {
    icon.style.cursor = 'pointer';
    icon.title = tooltipMessages[i] || '🏆';
  });

  console.log('✅ Egglish Profile JS cargado correctamente.');
});
