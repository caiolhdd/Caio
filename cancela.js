// O leitor reconhece o rosto e abre a cancela; tocar nele abre ou fecha.
{
  const cena = document.getElementById("topo");
  const leitor = document.getElementById("leitor");
  const estado = document.getElementById("estado");

  const mostrar = (aberta) => {
    cena.classList.toggle("aberta", aberta);
    leitor.setAttribute("aria-pressed", String(aberta));
    estado.textContent = aberta ? "Acesso liberado" : "Toque para abrir";
  };

  // Sem animação para quem pede menos movimento: a cancela já nasce aberta.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mostrar(false);
    const entrada = setTimeout(() => mostrar(true), 1100);
    leitor.addEventListener("click", () => clearTimeout(entrada));
  }

  leitor.addEventListener("click", () => mostrar(!cena.classList.contains("aberta")));
}
