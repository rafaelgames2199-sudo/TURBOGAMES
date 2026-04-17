// Lista de nomes para os primeiros jogos (os mais famosos)
const topGames = [
    "Super Mario World", "The Legend of Zelda", "Super Metroid", "Donkey Kong Country",
    "Super Mario Kart", "Street Fighter II", "Mega Man X", "Chrono Trigger", 
    "Final Fantasy VI", "Mortal Kombat II", "Killer Instinct", "Top Gear", 
    "Aladdin", "Rock n Roll Racing", "International Superstar Soccer", "Contra III",
    "Super Castlevania IV", "Sunset Riders", "Yoshi's Island", "Goof Troop"
];

const grid = document.getElementById('gameGrid');

function buildLibrary() {
    for (let i = 1; i <= 1000; i++) {
        // Define o nome: usa a lista ou gera um nome padrão para o restante
        let name = topGames[i-1] ? topGames[i-1] : `SNES Classic Game #${i}`;
        
        // Formatação do ID para as imagens (001, 002...)
        let id = i.toString().padStart(3, '0');
        
        // URLs baseadas no acervo RetroGames
        let imgUrl = `https://www.retrogames.cz/games/${id}/SNES/SNES_01.gif`;
        let playUrl = `https://www.retrogames.cz/play_${i}-SNES.php`;

        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${imgUrl}" onerror="this.src='https://via.placeholder.com/160x120/1a1a1a/e60012?text=SNES+GAME'">
            <h3>${name}</h3>
            <a href="${playUrl}" target="_blank" class="play-btn">JOGAR AGORA</a>
        `;
        grid.appendChild(card);
    }
}

// Mecanismo de Busca em Tempo Real
function searchEngine() {
    let input = document.getElementById('gameSearch').value.toLowerCase();
    let cards = document.getElementsByClassName('game-card');
    
    for (let card of cards) {
        let title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = title.includes(input) ? "" : "none";
    }
}

// Iniciar sistema
window.onload = buildLibrary;

// Bloqueio de tecla F12 (Proteção básica)
document.onkeydown = function(e) {
    if (e.keyCode == 123) return false;
};
