document.addEventListener("DOMContentLoaded", () => {

  // Reveal elements as they enter the viewport.
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }


  // Falling plum blossoms in both crimson sections.
  const petalContainers = document.querySelectorAll("[data-petals]");
  const petalSymbols = ["✿", "❀", "✧", "·"];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reducedMotion) {

    petalContainers.forEach((container) => {

      function createPetal() {
        if (document.hidden) return;

        const petal = document.createElement("span");

        petal.className = "floating-petal";

        petal.textContent =
          petalSymbols[
            Math.floor(Math.random() * petalSymbols.length)
          ];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = (10 + Math.random() * 15) + "px";
        petal.style.animationDuration = (10 + Math.random() * 13) + "s";
        petal.style.setProperty(
          "--drift",
          (Math.random() * 180 - 90) + "px"
        );

        petal.style.opacity =
          (0.25 + Math.random() * 0.5).toString();

        container.appendChild(petal);

        petal.addEventListener("animationend", () => {
          petal.remove();
        });
      }

      // Initial petals.
      for (let i = 0; i < 12; i++) {
        setTimeout(createPetal, i * 350);
      }

      // Continuous falling petals.
      setInterval(createPetal, 1100);

    });

  }

});
