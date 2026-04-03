document.addEventListener("DOMContentLoaded", () => {
  const btnGestion = document.querySelector(".btnGestion");
  const btnPaiement = document.querySelectorAll(".btnPaiement");
  const btnAccueil = document.querySelector(".btnAccueil");
  const btnListeEtudiants = document.querySelector(".btnListeEtudiants");
  const modal = document.getElementById("modal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");

  // --- Gestion du Modal ---
  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      modal.classList.replace("hidden", "flex");
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  // --- Navigation ---
  if (btnGestion) {
    btnGestion.addEventListener("click", () => {
      window.location.href = "gererEtudiants.html";
    });
  }

  btnPaiement.forEach((n) => {
    if (n) {
      n.addEventListener("click", () => {
        window.location.href = "pagePaiement.html";
      });
    }
  });

  if (btnAccueil) {
    btnAccueil.addEventListener("click", () => {
      window.location.href = "pageAccueil.html";
    });
  }

  if (btnListeEtudiants) {
    btnListeEtudiants.addEventListener("click", () => {
      window.location.href = "pageListeEtudiants.html";
    });
  }
});
