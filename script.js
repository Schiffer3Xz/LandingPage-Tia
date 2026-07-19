const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('menu').classList.remove('open');
  });
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 5px 20px rgba(14,31,58,0.08)';
  } else {
    header.style.boxShadow = 'none';
  }
});

const header = document.querySelector("header");

let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 300) {
        // Descendo
        header.classList.add("hide");
    } else if (currentScroll < lastScroll && currentScroll < 300) {
        // Subindo
        header.classList.remove("hide");
    }

    lastScroll = currentScroll;
});
