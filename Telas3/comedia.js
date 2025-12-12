document.querySelectorAll(".movie-card").forEach(card => {
  card.addEventListener("click", () => {
    const id = card.dataset.id;
    window.location.href = "Telas4/filmes.html?id=" + id;
  });
});



const sortAZ = document.getElementById("sortAZ");
const grid = document.querySelector(".movies-grid");

sortAZ.addEventListener("click", () => {
  const cards = Array.from(document.querySelectorAll(".movie-card"));

  cards
    .sort((a, b) => {
      const titleA = a.querySelector("p").innerText.toLowerCase();
      const titleB = b.querySelector("p").innerText.toLowerCase();
      return titleA.localeCompare(titleB);
    })
    .forEach(card => grid.appendChild(card));
});

