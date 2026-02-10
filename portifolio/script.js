
// Seleciona os elementos que terão animação
const elementos = document.querySelectorAll('.fade-in, .avatar');

// Cria o observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // para não observar novamente
    }
  });
}, { threshold: 0.1 }); // ativa quando 10% do elemento aparece

// Observa cada elemento com delay escalonado
elementos.forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.2}s`; // cada elemento espera 0.2s a mais
  observer.observe(el);
});
