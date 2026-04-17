let myNick = "";
const fakeDB = ["Rex_Turbo", "Ghost_Killer", "Bia_Gamer", "Dante_X1", "Shadow_Elite"];

window.onload = () => {
    const saved = localStorage.getItem("turbo_vault");
    if(saved) {
        myNick = saved;
        document.getElementById('authScreen').style.display = 'none';
        document.getElementById('userDisplay').innerText = "PLAYER: " + myNick.toUpperCase();
    }
};

function initSystem() {
    const val = document.getElementById('userInput').value;
    if(val.length >= 3) {
        myNick = val;
        localStorage.setItem("turbo_vault", val);
        location.reload();
    }
}

function exitSystem() {
    if(confirm("Sair do sistema?")) {
        localStorage.removeItem("turbo_vault");
        location.reload();
    }
}

function runSearch() {
    const term = document.getElementById('findInput').value.toLowerCase();
    const res = document.getElementById('searchResults');
    res.innerHTML = "";
    if(!term) return;
    fakeDB.forEach(p => {
        if(p.toLowerCase().includes(term)) {
            res.innerHTML += `<div style="display:flex; justify-content:space-between; padding:8px; border-bottom:1px solid #222;"><span>${p}</span><button onclick="addFriend('${p}')">ADD</button></div>`;
        }
    });
}

function addFriend(name) {
    document.getElementById('friendsList').innerHTML += `<div style="padding:5px;">${name}</div>`;
    alert(name + " adicionado!");
}

function sideToggle() {
    const s = document.getElementById('sideMenu');
    const g = document.getElementById('glass');
    s.classList.toggle('active');
    g.style.display = s.classList.contains('active') ? 'block' : 'none';
}

function popToggle(id) {
    const el = document.getElementById(id);
    el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function pushMsg() {
    const i = document.getElementById('chatInput');
    if(!i.value) return;
    document.getElementById('chatFeed').innerHTML += `<div><b>${myNick}:</b> ${i.value}</div>`;
    i.value = "";
}
