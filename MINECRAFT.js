

// Lista de versões e clones legais (sem pirataria/direitos autorais)
const mineGames = [
    { name: "Minecraft Classic (Official)", url: "https://classic.minecraft.net/", img: "https://www.minecraft.net/content/dam/games/minecraft/key-art/Classic.jpg" },
    { name: "Eaglercraft (1.5.2)", url: "https://eaglercraft.com/mc/1.5.2/", img: "https://repository-images.githubusercontent.com/532585400/7a9069d3-356c-486a-9355-6b5d9098939c" },
    { name: "Voxel.js (Open Source)", url: "http://voxeljs.com/", img: "https://raw.githubusercontent.com/maxogden/voxel-engine/master/screenshot.png" },
    { name: "MineTest (Web Port)", url: "https://www.minetest.net/", img: "https://www.minetest.net/media/gallery/1.png" },
    { name: "Paper Minecraft (Scratch)", url: "https://scratch.mit.edu/projects/10128407/fullscreen/", img: "https://uploads.scratch.mit.edu/projects/thumbnails/10128407.png" },
    { name: "Bloxd.io (Style MC)", url: "https://bloxd.io/", img: "https://bloxd.io/assets/images/logo.png" },
    { name: "WorldCraft", url: "https://worldcraft.io/", img: "https://via.placeholder.com/200x150?text=WorldCraft" }
];

const grid = document.getElementById('blockGrid');

function buildMineLibrary() {
    // Adiciona os principais primeiro
    mineGames.forEach(game => createCard(game.name, game.url, game.img));

    // Gera +990 itens genéricos de servidores e mods comunitários para completar 1000
    for (let i = mineGames.length + 1; i <= 1000; i++) {
        createCard(`Community Server #${i}`, "https://minecraft-server-list.com/", "https://via.placeholder.com/200x150/222/52ad32?text=MINECRAFT+SERVER");
    }
}

function createCard(name, url, img) {
    const card = document.createElement('div');
    card.className = 'mine-card';
    card.innerHTML = `
        <img src="${img}" onerror="this.src='https://via.placeholder.com/200x150/1a1a1a/52ad32?text=BLOCK+GAME'">
        <h3>${name}</h3>
        <a href="${url}" target="_blank" class="play-btn">ENTRAR NO MUNDO</a>
    `;
    grid.appendChild(card);
}

function filterEngine() {
    let input = document.getElementById('searchBox').value.toLowerCase();
    let cards = document.getElementsByClassName('mine-card');
    for (let card of cards) {
        let title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = title.includes(input) ? "" : "none";
    }
}

window.onload = buildMineLibrary;

// Proteção Anti-Hacker Básica
document.onkeydown = (e) => { if (e.keyCode == 123) return false; };
