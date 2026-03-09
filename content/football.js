const players = [
    {
        name: "Rocco Becht",
        position: "Quarterback",
        year: "Sophomore",
        hometown: "Tampa, Florida",
        stat: "2,845 passing yards"
    },
    {
        name: "Abu Sama III",
        position: "Running Back",
        year: "Freshman",
        hometown: "Des Moines, Iowa",
        stat: "914 rushing yards"
    },
    {
        name: "Jaylin Noel",
        position: "Wide Receiver",
        year: "Senior",
        hometown: "Kansas City, Missouri",
        stat: "978 receiving yards"
    },
    {
        name: "Beau Freyler",
        position: "Defensive Back",
        year: "Senior",
        hometown: "Centerville, South Dakota",
        stat: "76 total tackles"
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
                <h3>${player.name}</h3>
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