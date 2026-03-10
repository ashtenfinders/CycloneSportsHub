const dataPath = "../data/PlayerPages.json";

function getPlayerId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function loadPlayerData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();

        const playerId = getPlayerId();

        if (!playerId || !data.players || !data.players[playerId]) {
            showMissingPlayer();
            return;
        }

        const player = data.players[playerId];

        renderPlayerHeader(player);
        renderSeasonSummary(player);
        renderSeasonTable(player);
        renderGamesTable(player);
    } catch (error) {
        console.error("Error loading player data:", error);
        showMissingPlayer();
    }
}

function showMissingPlayer() {
    document.getElementById("playerHeroName").textContent = "Player Not Found";
    document.getElementById("playerHeroSubtitle").textContent = "We could not load this player profile.";
    document.getElementById("playerName").textContent = "Player not found";
}

function renderPlayerHeader(player) {
    document.title = `${player.name} | Cyclone Sports Hub`;

    document.getElementById("playerHeroName").textContent = player.name;
    document.getElementById("playerHeroSubtitle").textContent = `${player.position} • ${player.year} • ${player.hometown}`;

    const playerImage = document.getElementById("playerImage");
    playerImage.src = player.image;
    playerImage.alt = player.name;

    document.getElementById("playerName").textContent = player.name;
    document.getElementById("playerPosition").textContent = player.position;
    document.getElementById("playerYear").textContent = player.year;
    document.getElementById("playerHometown").textContent = player.hometown;
}

function renderSeasonSummary(player) {
    const summary = player.seasonSummary;

    document.getElementById("summaryTitle").textContent = summary.title || "Season Summary";

    document.getElementById("sumYds").textContent = summary.yards;
    document.getElementById("sumTd").textContent = summary.td;
    document.getElementById("sumInt").textContent = summary.int;
    document.getElementById("sumQbr").textContent = summary.qbr;

    document.getElementById("sumYdsRank").textContent = summary.yardsRank || "";
    document.getElementById("sumTdRank").textContent = summary.tdRank || "";
    document.getElementById("sumIntRank").textContent = summary.intRank || "";
    document.getElementById("sumQbrRank").textContent = summary.qbrRank || "";
}

function renderSeasonTable(player) {
    const head = document.getElementById("seasonTableHead");
    const body = document.getElementById("seasonTableBody");

    head.innerHTML = `
        <tr>
            <th>Year</th>
            <th>CMP</th>
            <th>ATT</th>
            <th>CMP%</th>
            <th>YDS</th>
            <th>AVG</th>
            <th>TD</th>
            <th>INT</th>
            <th>LNG</th>
            <th>SACK</th>
            <th>RTG</th>
        </tr>
    `;

    body.innerHTML = "";

    player.seasonStats.forEach((stat) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${stat.year}</td>
            <td>${stat.cmp}</td>
            <td>${stat.att}</td>
            <td>${stat.cmpPercent}</td>
            <td>${stat.yds}</td>
            <td>${stat.avg}</td>
            <td>${stat.td}</td>
            <td>${stat.int}</td>
            <td>${stat.lng}</td>
            <td>${stat.sack}</td>
            <td>${stat.rtg}</td>
        `;
        body.appendChild(row);
    });
}

function renderGamesTable(player) {
    const head = document.getElementById("gamesTableHead");
    const body = document.getElementById("gamesTableBody");

    head.innerHTML = `
        <tr>
            <th>Date</th>
            <th>Opp</th>
            <th>Result</th>
            <th>CMP</th>
            <th>ATT</th>
            <th>YDS</th>
            <th>CMP%</th>
            <th>AVG</th>
            <th>TD</th>
            <th>INT</th>
            <th>LNG</th>
            <th>SACK</th>
            <th>RTG</th>
            <th>QBR</th>
        </tr>
    `;

    body.innerHTML = "";

    player.lastGames.forEach((game) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${game.date}</td>
            <td>${game.opp}</td>
            <td>${game.result}</td>
            <td>${game.cmp}</td>
            <td>${game.att}</td>
            <td>${game.yds}</td>
            <td>${game.cmpPercent}</td>
            <td>${game.avg}</td>
            <td>${game.td}</td>
            <td>${game.int}</td>
            <td>${game.lng}</td>
            <td>${game.sack}</td>
            <td>${game.rtg}</td>
            <td>${game.qbr}</td>
        `;
        body.appendChild(row);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadPlayerData();
});