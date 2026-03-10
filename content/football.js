const dataPath = "../data/data.json";

let featuredPlayers = [];
let scheduleGames = [];
let showAllGames = false;

async function loadFootballData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();

        featuredPlayers = data.football.featuredPlayers;
        scheduleGames = data.football.schedule;

        renderPlayers();
        renderSchedule();
    } catch (error) {
        console.error("Error loading football data:", error);
    }
}

function renderPlayers() {
    const playerContainer = document.getElementById("playerContainer");
    playerContainer.innerHTML = "";

    featuredPlayers.forEach((player) => {
        const playerCard = document.createElement("div");
        playerCard.className = "col-md-6 col-lg-3";

        const playerName = player.playerId
            ? `<a href="player.html?id=${player.playerId}" class="player-link">${player.name}</a>`
            : player.name;

        playerCard.innerHTML = `
            <div class="player-card h-100">
                <div class="player-card-top">
                    <h3>${playerName}</h3>
                    <img src="${player.image}" alt="${player.name}" class="player-image">
                </div>
                <p><strong>Position:</strong> ${player.position}</p>
                <p><strong>Year:</strong> ${player.year}</p>
                <p><strong>Hometown:</strong> ${player.hometown}</p>
                <p><strong>Key Stat:</strong> ${player.stat}</p>
            </div>
        `;

        playerContainer.appendChild(playerCard);
    });
}

function renderSchedule() {
    const scheduleList = document.getElementById("scheduleList");
    const toggleBtn = document.getElementById("toggleScheduleBtn");

    scheduleList.innerHTML = "";

    const gamesToShow = showAllGames ? scheduleGames : scheduleGames.slice(0, 5);

    gamesToShow.forEach((game) => {
        const row = document.createElement("div");
        row.className = "schedule-row";

        if (game.opponent.toLowerCase() === "bye") {
            row.classList.add("bye-week");
            row.innerHTML = `
                <div class="schedule-marker"></div>
                <div class="schedule-team-block">
                    <span class="schedule-opponent">Bye Week</span>
                </div>
                <div class="schedule-date">${game.date}</div>
            `;
        } else {
            row.innerHTML = `
                <div class="schedule-marker">${game.marker}</div>
                <div class="schedule-team-block">
                    <img src="${game.logo}" alt="${game.opponent} logo" class="schedule-logo">
                    <span class="schedule-opponent">${game.opponent}</span>
                </div>
                <div class="schedule-date">${game.date}</div>
            `;
        }

        scheduleList.appendChild(row);
    });

    if (toggleBtn) {
        toggleBtn.textContent = showAllGames ? "Show Less" : "See More";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadFootballData();

    const toggleBtn = document.getElementById("toggleScheduleBtn");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            showAllGames = !showAllGames;
            renderSchedule();
        });
    }
});