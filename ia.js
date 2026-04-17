// Banco de dados híbrido (Exemplos de jogos atuais/clones e retro)
const database = [
    { name: "Minecraft Classic", type: "atual", url: "https://classic.minecraft.net/", img: "https://www.minecraft.net/content/dam/games/minecraft/key-art/Classic.jpg" },
    { name: "Venge.io (FPS Atual)", type: "atual", url: "https://venge.io/", img: "https://venge.io/social.png" },
    { name: "Super Mario World", type: "retro", url: "https://www.retrogames.cz/play_289-SNES.php", img: "https://www.retrogames.cz/games/044/SNES/SNES_01.gif" },
    { name: "Shell Shockers", type: "atual", url: "https://shellshock.io/", img: "https://shellshock.io/img/logo.png" },
    { name: "The Legend of Zelda", type: "retro", url: "https://www.retrogames.cz/play_035-SNES.php", img: "https://www.retrogames.cz/games/035/SNES/SNES_01.gif" },
    { name: "Krunker.io", type: "atual", url: "https://krunker.io/", img: "https://krunker.io/img/logo_1.png" }
];

const grid = document.getElementById('gameGrid');

function initSystem() {
    // 1. Carrega os destaques
    database.forEach(game => createCard(game));

    // 2. Gera o restante até 1000 usando diretórios de preservação
    for (let i = database.length + 1; i <= 1000; i++) {
        const isRetro = i % 2 === 0;
        const mockGame = {
            name: isRetro ? `Retro Archive Unit ${i}` : `Modern Web Game ${i}`,
            type: isRetro ? "retro" : "atual",
            url: isRetro ? `https://www.retrogames.cz/play_${i}-SNES.php` : `https://poki.com/`,
            img: isRetro ? `https://www.retrogames.cz/games/${i.toString().padStart(3, '0')}/SNES/SNES_01.gif` : `https://via.placeholder.com/200x130/111/00d4ff?text=Modern+JS+Game`
        };
        createCard(mockGame);
    }
}

function createCard(game) {
    const card = document.createElement('div');
    card.className = `game-card ${game.type}`;
    card.innerHTML = `
        <img src="${game.img}" onerror="this.src='https://via.placeholder.com/200x130/111/333?text=LOADING...'">
        <div class="game-info">
            <h3>${game.name}</h3>
            <a href="${game.url}" target="_blank" class="btn-play">EXECUTAR</a>
        </div>
    `;
    grid.appendChild(card);
}

// Mecanismo de Busca
function engineSearch() {
    let query = document.getElementById('search').value.toLowerCase();
    let cards = document.getElementsByClassName('game-card');
    for (let card of cards) {
        card.style.display = card.innerText.toLowerCase().includes(query) ? "" : "none";
    }
}

// Filtro por categoria
function filterType(type) {
    let cards = document.getElementsByClassName('game-card');
    for (let card of cards) {
        if (type === 'todos') card.style.display = "";
        else card.style.display = card.classList.contains(type) ? "" : "none";
    }
}

window.onload = initSystem;

// Anti-DevTools básica
document.onkeydown = (e) => { if (e.keyCode == 123) return false; };


