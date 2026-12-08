// Collez ici l'adresse de chaque projet (GitHub ou démo), entre les guillemets.
const LIENS = {
  bibliotheque: "",
  plateforme: "",
  etablissement: "",
  municipalite: ""
};

document.querySelectorAll("[data-projet]").forEach(a => {
  const url = LIENS[a.dataset.projet];
  if (!url) {
    a.addEventListener("click", e => e.preventDefault()); // pas encore de lien
    return;
  }
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
});

// Apparition des blocs au défilement
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const vue = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    vue.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll(".projects article, .skills div, .timeline li").forEach(el => {
    el.classList.add("reveal");
    vue.observe(el);
  });
}
