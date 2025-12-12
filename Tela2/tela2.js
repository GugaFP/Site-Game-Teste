// Seleciona todos os botões das pastas
const folderButtons = document.querySelectorAll(".folder-btn");

folderButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetPage = btn.getAttribute("data-target");
    if (targetPage) {
      window.location.href = targetPage;
    }
  });
});
