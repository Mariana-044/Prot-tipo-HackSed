// Exemplo simples de interação
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("header nav a");


  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert(`Você clicou em: ${link.textContent}`);
    });
  });
});


