// Убирает нижнию полоску у header при наведении на основные разделы у меню

document.querySelectorAll('.rezdel-menu').forEach(item => {
  item.addEventListener('mouseenter', () => {
    document.querySelector('header').classList.add('no-border');
  });
  item.addEventListener('mouseleave', () => {
    document.querySelector('header').classList.remove('no-border');
  });
});


window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");

  
  setTimeout(() => {
    preloader.classList.add("hidden");
    setTimeout(() => {
      preloader.style.display = "none";

      
      startHeroAnimations();

    }, 700); 
  }, 1000); 
});

// Поведение меню

(function() {
  const topBar = document.querySelector('.top-bar');
  const downBar = document.querySelector('.down-bar');
  if (!topBar || !downBar) return;

  let lastScrollY = window.scrollY;

  function updateHeaderState() {
    
    const currentScroll = window.scrollY;
    if (currentScroll > lastScrollY && currentScroll > 100) {
      topBar.classList.add('hidden');
    } else {
      topBar.classList.remove('hidden');
    }
    lastScrollY = currentScroll;

    
    const heroBottom = downBar.getBoundingClientRect().bottom; 
    const headerHeight = topBar.getBoundingClientRect().height;

    
    if (heroBottom > headerHeight) {
      topBar.classList.add('in-hero');
    } else {
      topBar.classList.remove('in-hero');
    }
  }

 
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', updateHeaderState);

  
  updateHeaderState();
})();


// ================= Магнитная анимация с шестерёнками =================
(() => {
  const canvas = document.getElementById('bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let W = canvas.width = innerWidth;
  let H = canvas.height = innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const gearImg = new Image();
  gearImg.src = "./images/shesterenka.png";

  window.addEventListener('resize', () => {
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    initGears();
  });

  const cursor = { x: W / 2, y: H / 2, active: false };
  window.addEventListener('mousemove', e => {
    cursor.x = e.clientX;
    cursor.y = e.clientY;
    cursor.active = true;
  });
  window.addEventListener('mouseleave', () => cursor.active = false);

  let gears = [];
  function rand(min, max) { return Math.random() * (max - min) + min }

  function initGears() {
    gears = [];
    const count = Math.max(80, Math.round((W * H) / 22000));
    for (let i = 0; i < count; i++) {
      gears.push({
        x: rand(0, W),
        y: rand(0, H),
        size: rand(20, 40),
        vx: rand(-1.5, 1.5),
        vy: rand(-1.5, 1.5),
        angle: rand(0, 360),
        rotationSpeed: rand(-0.05, 0.05)
      });
    }
  }
  initGears();

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5,8,12,0.7)';
    ctx.fillRect(0, 0, W, H);

    for (let g of gears) {
      g.x += g.vx;
      g.y += g.vy;
      g.angle += g.rotationSpeed;

      if (g.x < 0 || g.x > W) g.vx *= -1;
      if (g.y < 0 || g.y > H) g.vy *= -1;

      if (cursor.active) {
        const dx = g.x - cursor.x;
        const dy = g.y - cursor.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          const force = (1 - dist / 160) * 2.5;
          g.vx += (dx / dist) * force * 0.8;
          g.vy += (dy / dist) * force * 0.8;
        }
      }

      g.vx *= 0.96;
      g.vy *= 0.96;

      
      if (gearImg.complete) {
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.angle);
        ctx.drawImage(gearImg, -g.size / 2, -g.size / 2, g.size, g.size);
        ctx.restore();
      }
    }

    requestAnimationFrame(draw);
  }

  gearImg.onload = () => requestAnimationFrame(draw);
})();






// Переход с header на <section class="magnetic-section">

(() => {
  const header = document.querySelector("header");
  const magnetic = document.querySelector(".magnetic-section");

  if (!header || !magnetic) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        header.classList.add("fade-out");
        magnetic.classList.add("visible");
      } else {
        header.classList.remove("fade-out");
        magnetic.classList.remove("visible");
      }
    });
  }, {
    threshold: 0.25 
  });

  observer.observe(magnetic);
})();


// Скрипт для отправки формы

  // первая форма (в шапке)
  document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_qgi5pcq", "template_tmbvnfc", this)
      .then(() => {
        alert("✅ Заявка успешно отправлена!");
        this.reset();
      }, (err) => {
        alert("❌ Ошибка: " + JSON.stringify(err));
      });
  });

  // вторая форма (в разделе "Контакты")
  document.getElementById("contact-form-2").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_qgi5pcq", "template_tmbvnfc", this)
      .then(() => {
        alert("✅ Сообщение успешно отправлено!");
        this.reset();
      }, (err) => {
        alert("❌ Ошибка: " + JSON.stringify(err));
      });
  });




/* О нас в магнитной анимации */


    gsap.registerPlugin(ScrollTrigger);

  const features = gsap.utils.toArray(".company-features .feature");

  gsap.to(features, {
    scrollTrigger: {
      trigger: ".magnetic-section",
      start: "top top",
      end: "+=" + (features.length / 5 * 100) + "%", 
      scrub: true,
      pin: true,
      pinSpacing: true,
    },
    opacity: 1,
    stagger: 1, 
  });



// Плашки со станками

document.addEventListener("DOMContentLoaded", () => {
  const nodes = Array.from(document.querySelectorAll('.cards-container li'));
  const directions = {0: 'top', 1: 'right', 2: 'bottom', 3: 'left'};
  const classNames = ['in', 'out'].map(p => Object.values(directions).map(d => `${p}-${d}`)).flat();

  function getDirectionKey(ev, node) {
    const { width, height, top, left } = node.getBoundingClientRect();
    const l = ev.pageX - (left + window.pageXOffset);
    const t = ev.pageY - (top + window.pageYOffset);
    const x = (l - (width/2)) * (width > height ? (height/width) : 1);
    const y = (t - (height/2)) * (height > width ? (width/height) : 1);
    return Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
  }

  class Item {
    constructor(element) {
      this.element = element;
      this.element.addEventListener('mouseenter', ev => this.update(ev, 'in'));
      this.element.addEventListener('mouseleave', ev => this.update(ev, 'out'));
    }
    update(ev, prefix) {
      this.element.classList.remove(...classNames);
      this.element.classList.add(`${prefix}-${directions[getDirectionKey(ev, this.element)]}`);
    }
  }

  nodes.forEach(node => new Item(node));
});



// ===== Анимация футера =====
document.addEventListener("DOMContentLoaded", () => {
  gsap.from(".site-footer .footer-container", {
    scrollTrigger: {
      trigger: ".site-footer",
      start: "top 90%", 
    },
    opacity: 0,
    y: 80,
    duration: 1.2,
    ease: "power3.out"
  });

  gsap.from(".footer-bottom", {
    scrollTrigger: {
      trigger: ".site-footer",
      start: "top 85%",
    },
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 0.3,
    ease: "power2.out"
  });
});






// Карточки услуг (появляются по очереди)


gsap.from(".services-title", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".services-title",
    start: "top 85%",
  }
});


gsap.from(".cards-container li", {
  opacity: 0,
  y: 50,
  duration: 1,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".cards-container",
    start: "top 80%",
  }
});

// Контакты (левая колонка и форма вместе)
gsap.from(".contacts-wrapper", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".contacts-wrapper",
    start: "top 80%",
  }
});

// Карта
gsap.from(".map-container", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".map-container",
    start: "top 85%",
  }
});






// Сохраняем позицию перед уходом/обновлением
  window.addEventListener("beforeunload", () => {
    localStorage.setItem("scrollPos", window.scrollY);
  });

  // Восстанавливаем после загрузки
  window.addEventListener("load", () => {
    const scrollPos = localStorage.getItem("scrollPos");
    if (scrollPos !== null) {
      window.scrollTo(0, parseInt(scrollPos));
    }
  });








  //Уход названия компании и перебитие заявкой

gsap.to(".company-intro h1, .company-intro p", {
  scrollTrigger: {
    trigger: ".down-bar",
    start: "top+=0% top",   
    end: "top+=10% top",   
    scrub: true
  },
  opacity: 0,
  y: "-8vh"
});

// Появление формы — синхронно, но чуть позже начала
gsap.to(".contact-section", {
  scrollTrigger: {
    trigger: ".down-bar",
    start: "top+=5% top",   
    end: "top+=5% top",    
    scrub: true
  },
  opacity: 1,
  y: "0vh"
});









gsap.registerPlugin(ScrollTrigger);

// Появление заголовка
gsap.to(".hero-title", {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contacts",
    start: "top 85%"
  }
});

// Левая колонка по элементам
gsap.to(".contact-info p, .socials a", {
  opacity: 1,
  y: 0,
  duration: 0.7,
  stagger: 0.12,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contacts-wrapper",
    start: "top 85%"
  }
});

// Правая колонка (форма)
gsap.to(".contact-form input, .contact-form textarea, .contact-form button", {
  opacity: 1,
  y: 0,
  duration: 0.7,
  stagger: 0.1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contacts-wrapper",
    start: "top 85%"
  }
});

// Карта с маской и масштабированием
gsap.to(".map-container iframe", {
  clipPath: "inset(0 0% 0 0)",
  scale: 1,
  opacity: 1,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".map-container",
    start: "top 85%",
    end: "top 50%",
    scrub: true
  }
});



// ============ Анимация появления "лица сайта" ============


function startHeroAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  
  const tl = gsap.timeline();

 
  tl.fromTo(".down-bar-mask", 
    { y: "0%" }, 
    { y: "100%", duration: 1.8, ease: "power3.inOut" }
  );

  
  tl.from(".down-bar picture img", {
    y: "-20%",
    scale: 1.15,
    opacity: 0,
    duration: 2.3,
    ease: "power3.out"
  }, "-=1.0"); 

 
  tl.from(".company-intro > *", {
    x: -80,
    opacity: 0,
    duration: 2.6,
    stagger: 0.25,
    ease: "power3.out"
  }, "-=1.2");

  
  tl.from(".contact-section", {
    x: 80,
    opacity: 0,
    duration: 2.3,
    ease: "power3.out"
  }, "-=1.0");
}



