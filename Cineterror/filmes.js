const filmesTerror = [
  // === ANOS 60 ===
  {
    titulo: "Psicose",
    ano: 1960,
    decada: "1960",
    diretor: "Alfred Hitchcock",
    subgenero: "Suspense / Slasher",
    nota: "8.5",
    img: "imagens/psicose.jpg",
    sinopse: "Uma secretária foge após roubar dinheiro e passa a noite em um motel isolado."
  },
  {
    titulo: "O Bebê de Rosemary",
    ano: 1968,
    decada: "1960",
    diretor: "Roman Polanski",
    subgenero: "Terror Psicológico",
    nota: "8.0",
    img: "imagens/bebederosemary.jpg",
    sinopse: "Uma jovem grávida suspeita que seus vizinhos pertencem a um culto satânico."
  },
  // Adicione quantos filmes dos anos 60 quiser aqui...

  // === ANOS 70 ===
  {
    titulo: "O Exorcista",
    ano: 1973,
    decada: "1970",
    diretor: "William Friedkin",
    subgenero: "Possessão",
    nota: "8.1",
    img: "imagens/exorcista.jpg",
    sinopse: "Dois padres tentam salvar uma garota possuída por uma entidade demoníaca."
  },
  // Adicione quantos filmes dos anos 70 quiser aqui...

  // === ANOS 80 ===
  {
    titulo: "O Iluminado",
    ano: 1980,
    decada: "1980",
    diretor: "Stanley Kubrick",
    subgenero: "Psicológico",
    nota: "8.4",
    img: "imagens/iluminado.jpg",
    sinopse: "Isolado no inverno no Hotel Overlook, um escritor mergulha na loucura."
  }
  // Continue adicionando as décadas 1990, 2000, 2010 e 2020...
];

// Lê qual década a página atual pediu (definida no HTML)
const decadaPagina = document.body.dataset.decada || "Todas";
let termoBusca = "";

const grid = document.getElementById("moviesGrid");
const contadorFilmes = document.getElementById("contadorFilmes");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");

function renderizarFilmes() {
  const filtrados = filmesTerror.filter(filme => {
    const bateDecada = decadaPagina === "Todas" || filme.decada === decadaPagina;
    const bateBusca =
      filme.titulo.toLowerCase().includes(termoBusca) ||
      filme.diretor.toLowerCase().includes(termoBusca) ||
      filme.subgenero.toLowerCase().includes(termoBusca);
    return bateDecada && bateBusca;
  });

  if (contadorFilmes) {
    contadorFilmes.textContent = `${filtrados.length} ${filtrados.length === 1 ? "filme nesta seção" : "filmes nesta seção"}`;
  }

  grid.innerHTML = filtrados.map(filme => `
    <article class="movie-card" onclick="abrirModal(${filmesTerror.indexOf(filme)})">
      <div class="poster-box">
        <span class="decade-tag">Anos ${filme.decada.slice(2)}</span>
        <span class="rating-badge">★ ${filme.nota}</span>
        <img src="${filme.img}" alt="${filme.titulo}" loading="lazy">
        <div class="poster-overlay">
          <span class="btn-card">Ler Sinopse</span>
        </div>
      </div>
      <div class="movie-info">
        <span class="movie-genre">${filme.subgenero}</span>
        <h3>${filme.titulo}</h3>
        <p class="movie-year">${filme.ano} • ${filme.diretor}</p>
      </div>
    </article>
  `).join("");
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    termoBusca = e.target.value.toLowerCase().trim();
    renderizarFilmes();
  });
}

function abrirModal(indice) {
  const f = filmesTerror[indice];
  document.getElementById("modalImg").src = f.img;
  document.getElementById("modalDecade").textContent = `ANOS ${f.decada.slice(2)} • ${f.subgenero.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = `${f.titulo} (${f.ano})`;
  document.getElementById("modalMeta").textContent = `Direção: ${f.diretor} • Nota IMDb: ★ ${f.nota}`;
  document.getElementById("modalSinopse").textContent = f.sinopse;
  modal.classList.add("open");
}

if (closeModal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

renderizarFilmes();

document.querySelectorAll(".decade-btn").forEach(botao => {
  botao.classList.remove("active");
  
  const href = botao.getAttribute("href") || "";
  if (
    (decadaPagina === "Todas" && href.includes("index.html")) ||
    href.includes(`anos${decadaPagina.slice(2)}`) ||
    href.includes(`anos${decadaPagina}`)
  ) {
    botao.classList.add("active");
  }
});