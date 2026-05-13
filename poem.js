/* =============================================
   poem.js — Revelación secuencial del poema
   Se activa cuando las flores terminan de crecer
   ============================================= */

(function () {
  const sequence = [
    { id: 'sq',  delay: 0    },
    { id: 'pt',  delay: 900  },
    { id: 'ps',  delay: 1600 },
    { id: 's1',  delay: 2600 },
    { id: 'd1',  delay: 3800 },
    { id: 's2',  delay: 4600 },
    { id: 's3',  delay: 5800 },
    { id: 'd2',  delay: 7000 },
    { id: 's4',  delay: 7800 },
    { id: 's5',  delay: 9200 },
    { id: 'd3',  delay: 10400 },
    { id: 's6',  delay: 11200 },
    { id: 'cit', delay: 12800 },
  ];

  function reveal() {
    sequence.forEach(({ id, delay }) => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.classList.add('visible');
      }, delay);
    });
  }

  // Espera a que las flores terminen
  window.addEventListener('flowersComplete', reveal);

  // Fallback: si las flores tardan demasiado, revela de todas formas
  setTimeout(reveal, 12000);
})();
