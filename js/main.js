/* ==========================================================================
   nana_tatt — Interacciones del sitio (JavaScript ES6+, sin dependencias)
   ========================================================================== */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '573194727357';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año dinámico ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Cabecera fija + botón volver arriba ---------- */
  const header = $('.site-header');
  const toTop = $('.to-top');
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 40);
    toTop?.classList.toggle('is-visible', y > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    $('.brand')?.focus({ preventScroll: true });
  });

  /* ---------- Menú hamburguesa accesible ---------- */
  const toggle = $('.nav__toggle');
  const menu = $('#menu-principal');

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('a', menu)?.focus();
  };

  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  // Mantener el foco dentro del menú móvil
  menu?.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !menu.classList.contains('is-open')) return;
    const focusables = [...$$('a', menu), toggle];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (mq) => { if (mq.matches) setMenu(false); });

  /* ---------- Enlace activo para anclas (Testimonios) ---------- */
  if (location.hash === '#testimonios') {
    $$('.nav__link').forEach((a) => a.removeAttribute('aria-current'));
    $('.nav__link[href="index.html#testimonios"]')?.setAttribute('aria-current', 'page');
  }

  /* ---------- Animaciones de aparición ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Contadores animados (datos reales: años desde 2018) ---------- */
  const counters = $$('[data-count]');
  counters.forEach((el) => {
    const from = Number(el.dataset.fromYear);
    if (from) el.dataset.count = String(new Date().getFullYear() - from);
    el.textContent = el.dataset.count;
  });
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Filtros de galería ---------- */
  const filterBtns = $$('[data-filter]');
  const galleryItems = $$('.gallery__item');
  const filterStatus = $('.filter-status');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let visible = 0;
      galleryItems.forEach((item) => {
        const show = f === 'all' || item.dataset.category === f;
        item.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; item.classList.add('is-visible'); }
      });
      if (filterStatus) filterStatus.textContent = `Mostrando ${visible} ${visible === 1 ? 'trabajo' : 'trabajos'}`;
    });
  });

  /* ---------- Lightbox (galería interactiva) ---------- */
  const lb = $('#lightbox');
  if (lb) {
    const lbImg = $('.lightbox__img', lb);
    const lbCap = $('.lightbox__caption', lb);
    const lbCount = $('.lightbox__counter', lb);
    let list = [];
    let index = 0;
    let opener = null;

    const visibleTriggers = () => $$('[data-lightbox]').filter((el) => !el.closest('.is-hidden'));

    const show = (i) => {
      index = (i + list.length) % list.length;
      const el = list[index];
      lbImg.src = el.dataset.full;
      lbImg.alt = el.dataset.alt || '';
      lbImg.style.animation = 'none';
      void lbImg.offsetWidth; // reinicia la animación
      lbImg.style.animation = '';
      lbCap.innerHTML = '';
      const small = document.createElement('small');
      small.textContent = el.dataset.meta || '';
      lbCap.append(small, document.createTextNode(el.dataset.title || ''));
      lbCount.textContent = `${index + 1} / ${list.length}`;
    };

    const open = (trigger) => {
      list = visibleTriggers();
      opener = trigger;
      show(list.indexOf(trigger));
      if (typeof lb.showModal === 'function') lb.showModal();
      else lb.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      if (typeof lb.close === 'function') lb.close();
      else lb.removeAttribute('open');
    };
    lb.addEventListener('close', () => {
      document.body.style.overflow = '';
      opener?.focus();
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox]');
      if (trigger) open(trigger);
    });
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(index - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(index + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__stage')) close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'ArrowLeft') show(index - 1);
    });

    // Deslizar con el dedo en móviles
    let touchX = null;
    lb.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
      touchX = null;
    });
  }

  /* ---------- Carrusel de testimonios ---------- */
  const REVIEWS_KEY = 'nanatatt_reviews';
  const reviewTrack = $('#testimonios .slider__track');
  const reviewForm = $('#review-form');

  const getReviews = () => {
    try { return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]'); }
    catch (_) { return []; }
  };

  const createReviewStars = (rating) => {
    const stars = document.createElement('div');
    stars.className = 'testimonial__stars';
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `${rating} de 5 estrellas`);
    for (let i = 0; i < rating; i += 1) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-star');
      svg.append(use);
      stars.append(svg);
    }
    return stars;
  };

  const createReviewCard = (review) => {
    const item = document.createElement('li');
    item.className = 'testimonial';
    item.append(createReviewStars(Number(review.rating)));

    const quote = document.createElement('blockquote');
    const text = document.createElement('p');
    text.textContent = `“${review.comment}”`;
    quote.append(text);
    item.append(quote);

    const figure = document.createElement('figure');
    figure.style.margin = '0';
    const figcaption = document.createElement('figcaption');
    const avatar = document.createElement('span');
    avatar.className = 'testimonial__avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = `${review.name.charAt(0).toUpperCase()}.`;
    const details = document.createElement('span');
    const name = document.createElement('span');
    name.className = 'testimonial__name';
    name.textContent = review.name;
    const date = document.createElement('span');
    date.className = 'testimonial__date';
    date.textContent = review.date;
    details.append(name, date);
    figcaption.append(avatar, details);
    figure.append(figcaption);
    item.append(figure);
    return item;
  };

  if (reviewTrack) {
    const reviews = getReviews();
    if (reviews.length) {
      reviewTrack.textContent = '';
      reviews.forEach((review) => reviewTrack.append(createReviewCard(review)));
    }
  }

  if (reviewForm) {
    const status = $('#review-status');
    const ratingLabels = $$('.rating label', reviewForm);
    const ratingInputs = $$('.rating input', reviewForm);

    const paintRating = (value) => {
      ratingLabels.forEach((label) => {
        const input = document.getElementById(label.htmlFor);
        label.classList.toggle('is-active', Number(input.value) <= value);
      });
    };

    ratingLabels.forEach((label) => {
      label.addEventListener('mouseenter', () => {
        const input = document.getElementById(label.htmlFor);
        paintRating(Number(input.value));
      });
      label.addEventListener('mouseleave', () => {
        const checked = $('input[name="rating"]:checked', reviewForm);
        paintRating(checked ? Number(checked.value) : 0);
      });
    });
    ratingInputs.forEach((input) => input.addEventListener('change', () => paintRating(Number(input.value))));

    reviewForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = $('#review-name', reviewForm).value.trim();
      const comment = $('#review-comment', reviewForm).value.trim();
      const checked = $('input[name="rating"]:checked', reviewForm);

      status.className = 'review-form__status';
      if (!name || !comment || comment.length < 10 || !checked) {
        status.textContent = 'Completa tu nombre, una calificación y un comentario de al menos 10 caracteres.';
        status.classList.add('is-error');
        return;
      }

      const review = {
        name,
        comment,
        rating: Number(checked.value),
        date: new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
      };
      const reviews = [review, ...getReviews()].slice(0, 20);
      try {
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
      } catch (_) {
        status.textContent = 'No fue posible guardar el comentario en este navegador.';
        status.classList.add('is-error');
        return;
      }

      const empty = $('.testimonial--empty', reviewTrack);
      empty?.remove();
      reviewTrack.prepend(createReviewCard(review));
      reviewTrack.dispatchEvent(new CustomEvent('testimonials:changed'));
      reviewForm.reset();
      paintRating(0);
      status.textContent = '¡Gracias! Tu comentario quedó publicado.';
      status.classList.add('is-ok');
    });
  }

  $$('[data-slider]').forEach((slider) => {
    const track = $('.slider__track', slider);
    const slides = () => $$('.testimonial', track);
    const dotsWrap = $('.slider__dots', slider);
    const prev = $('[data-prev]', slider);
    const next = $('[data-next]', slider);

    const perView = () => {
      const first = slides()[0];
      if (!first) return 1;
      return Math.max(1, Math.round(track.clientWidth / first.getBoundingClientRect().width));
    };
    const pages = () => Math.max(1, slides().length - perView() + 1);
    const current = () => {
      const first = slides()[0];
      if (!first) return 0;
      const w = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      return Math.round(track.scrollLeft / w);
    };
    const goTo = (i) => {
      const list = slides();
      const target = list[Math.max(0, Math.min(i, list.length - 1))];
      if (!target) return;
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    const renderDots = () => {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < pages(); i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider__dot';
        dot.setAttribute('aria-label', `Ir al testimonio ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.append(dot);
      }
      update();
    };
    const update = () => {
      const c = Math.min(current(), pages() - 1);
      $$('.slider__dot', dotsWrap).forEach((d, i) => d.setAttribute('aria-current', String(i === c)));
      prev.disabled = c <= 0;
      next.disabled = c >= pages() - 1;
    };

    prev.addEventListener('click', () => goTo(current() - 1));
    next.addEventListener('click', () => goTo(current() + 1));
    let t;
    track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 80); }, { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    });
    track.addEventListener('testimonials:changed', renderDots);
    window.addEventListener('resize', renderDots);
    renderDots();
  });

  /* ---------- Preguntas frecuentes (acordeón) ---------- */
  $$('.faq__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('is-open', !isOpen);
    });
  });

  /* ---------- Formulario de reserva → WhatsApp ----------
     No hay servidor: el formulario valida los datos y abre WhatsApp con el
     mensaje redactado. El envío real lo confirma la persona en WhatsApp. */
  const form = $('#booking-form');
  if (form) {
    const status = $('.form__status', form);
    const idea = $('#idea', form);
    const counter = $('[data-char-count]', form);
    idea?.addEventListener('input', () => { counter.textContent = idea.value.length; });

    const setError = (name, msg) => {
      const field = form.elements[name];
      const wrap = (field instanceof RadioNodeList ? field[0] : field).closest('.field');
      const err = $(`#${name}-error`, form);
      wrap.classList.toggle('has-error', Boolean(msg));
      if (err) err.textContent = msg || '';
      if (!(field instanceof RadioNodeList)) field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    };

    const rules = {
      nombre: (v) => (v.trim().length < 2 ? 'Escribe tu nombre (mínimo 2 letras).' : ''),
      telefono: (v) => {
        const digits = v.replace(/\D/g, '');
        if (!digits) return 'Escribe tu número de celular.';
        return digits.length < 10 || digits.length > 13 ? 'Revisa el número: debe tener al menos 10 dígitos.' : '';
      },
      servicio: (v) => (!v ? 'Elige una opción.' : ''),
      zona: (v) => (!v ? 'Selecciona la zona del cuerpo.' : ''),
      idea: (v) => (v.trim().length < 15 ? 'Cuéntame un poco más de tu idea (mínimo 15 caracteres).' : ''),
      acepto: (_, el) => (!el.checked ? 'Debes aceptar el uso de tus datos para que pueda responderte.' : ''),
    };

    const validateField = (name) => {
      const el = form.elements[name];
      const value = el instanceof RadioNodeList ? el.value : el.value;
      return setError(name, rules[name](value, el));
    };

    Object.keys(rules).forEach((name) => {
      const el = form.elements[name];
      const els = el instanceof RadioNodeList ? [...el] : [el];
      els.forEach((input) => {
        input.addEventListener('blur', () => { if (input.dataset.touched) validateField(name); });
        input.addEventListener('change', () => { input.dataset.touched = '1'; validateField(name); });
        input.addEventListener('input', () => {
          if (input.closest('.field')?.classList.contains('has-error')) validateField(name);
        });
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const results = Object.keys(rules).map(validateField);
      if (results.includes(false)) {
        status.className = 'form__status form__status--error';
        status.textContent = 'Revisa los campos marcados para continuar.';
        const firstError = $('.has-error input, .has-error select, .has-error textarea', form);
        firstError?.focus();
        return;
      }

      const d = new FormData(form);
      const lines = [
        '¡Hola Natalia! Quiero reservar/cotizar un tatuaje 🎨',
        '',
        `• Nombre: ${d.get('nombre').trim()}`,
        `• Celular: ${d.get('telefono').trim()}`,
        `• Servicio: ${d.get('servicio')}`,
        `• Zona del cuerpo: ${d.get('zona')}`,
        d.get('tamano').trim() ? `• Tamaño aproximado: ${d.get('tamano').trim()}` : '',
        d.get('disponibilidad').trim() ? `• Disponibilidad: ${d.get('disponibilidad').trim()}` : '',
        '',
        `Mi idea: ${d.get('idea').trim()}`,
        '',
        '(Mensaje enviado desde la página web)',
      ].filter((l, i, arr) => l !== '' || arr[i - 1] !== '');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      const win = window.open(url, '_blank', 'noopener');

      status.className = 'form__status form__status--ok';
      status.innerHTML = '';
      const msg = document.createElement('span');
      msg.textContent = win
        ? 'Abrimos WhatsApp con tu mensaje listo. Recuerda presionar “enviar” en WhatsApp para que Natalia lo reciba. '
        : 'Tu navegador bloqueó la ventana emergente. ';
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = win ? '¿No se abrió? Toca aquí.' : 'Toca aquí para abrir WhatsApp con tu mensaje.';
      status.append(msg, link);
    });
  }
})();
