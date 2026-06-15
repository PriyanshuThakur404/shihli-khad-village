const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

function setExpanded(next){
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', String(next));
}

if (toggle && nav){
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    setExpanded(isOpen);
  });

  // Close on link click (mobile)
  nav.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.tagName === 'A'){
      nav.classList.remove('open');
      setExpanded(false);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {

  const images = document.querySelectorAll(".gallery-preview img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close");

  if (!lightbox || !lightboxImg || !closeBtn) return;

  images.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

});
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {

  let current = 0;

  setInterval(() => {

    slides[current].classList.remove("active");

    current = (current + 1) % slides.length;

    slides[current].classList.add("active");

  }, 4000);

}
document.addEventListener("DOMContentLoaded", () => {

  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {

    const target = Number(counter.dataset.target);
    let count = 0;

    const updateCounter = () => {

      const increment = target / 100;

      if (count < target) {

        count += increment;

        counter.innerText =
          target % 1 !== 0
            ? count.toFixed(2)
            : Math.ceil(count);

        requestAnimationFrame(updateCounter);

      } else {

        counter.innerText = target;

      }
    };

    updateCounter();
  });

});
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
});

reveals.forEach(el => observer.observe(el));