const players = [
    {
        name: "Jaylen Raynor",
        position: "Quarterback",
        year: "Junior",
        hometown: "Kernersville, North Carolina",
        stat: "3,361 passing yards",
        image: "../assets/images/JaylenRaynor.png"
    },
    {
        name: "Kyle Konrardy",
        position: "Kicker",
        year: "Sophomore",
        hometown: "Dubuque, Iowa",
        stat: "Season long FG 63 yards",
        image: "../assets/images/KyleKonrardy.png"
    },
    {
        name: "Cody Jackson",
        position: "Wide Receiver",
        year: "Junior",
        hometown: "Richmond, Texas",
        stat: "799 receiving yards",
        image: "../assets/images/CodyJackson.png"
    },
    {
        name: "Isaac Terrell",
        position: "Defensive End",
        year: "Junior",
        hometown: "Lehi, Utah",
        stat: "7 sacks",
        image: "../assets/images/IsaacTerrell.png"
    }
];

const games = [
    {
        marker: "vs",
        opponent: "SE Missouri",
        date: "Sept. 5",
        logo: "../assets/images/SEMO.webp"
    },
    {
        marker: "@",
        opponent: "Iowa",
        date: "Sept. 12",
        logo: "../assets/images/IOWA.png"
    },
    {
        marker: "vs",
        opponent: "Bowling Green",
        date: "Sept. 19",
        logo: "../assets/images/BowlingGreen.svg"
    },
    {
        marker: "vs",
        opponent: "Utah",
        date: "Sept. 26",
        logo: "../assets/images/UTAH.svg"
    },
    {
        marker: "vs",
        opponent: "West Virginia",
        date: "Oct. 3",
        logo: "../assets/images/WestVirginia.svg"
    },
    {
        marker: "@",
        opponent: "BYU",
        date: "Oct. 10",
        logo: "../assets/images/BYU.png"
    },
    {
        marker: "",
        opponent: "Bye",
        date: "Oct. 17",
        logo: ""
    },
    {
        marker: "@",
        opponent: "Arizona",
        date: "Oct. 24",
        logo: "../assets/images/Arizona.png"
    },
    {
        marker: "vs",
        opponent: "Oklahoma State",
        date: "Oct. 31",
        logo: "../assets/images/OklahomaState.png"
    },
    {
        marker: "@",
        opponent: "Baylor",
        date: "Nov. 7",
        logo: "../assets/images/Baylor.png"
    },
    {
        marker: "vs",
        opponent: "Cincinnati",
        date: "Nov. 14",
        logo: "../assets/images/cincinatti.png"
    },
    {
        marker: "@",
        opponent: "UCF",
        date: "Nov. 21",
        logo: "../assets/images/UCF.svg"
    },
    {
        marker: "vs",
        opponent: "Kansas State",
        date: "Nov. 28",
        logo: "../assets/images/KansasState.png"
    }
];

let showAllGames = false;

function renderPlayers() {
    const playerContainer = document.getElementById("playerContainer");
    playerContainer.innerHTML = "";

    players.forEach((player) => {
        const playerCard = document.createElement("div");
        playerCard.className = "col-md-6 col-lg-3";

        playerCard.innerHTML = `
            <div class="player-card h-100">
                <div class="player-card-top">
                    <h3>${player.name}</h3>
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

    const gamesToShow = showAllGames ? games : games.slice(0, 5);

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

    if (showAllGames) {
        toggleBtn.textContent = "Show Less";
    } else {
        toggleBtn.textContent = "See More";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderPlayers();
    renderSchedule();

    const toggleBtn = document.getElementById("toggleScheduleBtn");

    toggleBtn.addEventListener("click", () => {
        showAllGames = !showAllGames;
        renderSchedule();
    });
});