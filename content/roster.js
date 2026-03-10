const dataPath = "../data/data.json";

let roster = [];

const yearOrder = {
    "Fr.": 1,
    "So.": 2,
    "Jr.": 3,
    "Sr.": 4
};

let currentSort = "lastName";
let currentDirection = "asc";

async function loadRosterData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();

        roster = data.roster;

        const initialRoster = getSortedRoster(currentSort, currentDirection);
        renderRoster(initialRoster);
        updateSortHeaderStyles();
    } catch (error) {
        console.error("Error loading roster data:", error);
    }
}

function renderRoster(data) {
    const tableBody = document.getElementById("rosterTableBody");
    tableBody.innerHTML = "";

    data.forEach((player) => {
        const row = document.createElement("tr");

        const playerName = player.playerId
            ? `<a href="player.html?id=${player.playerId}" class="player-link">${player.name}</a>`
            : player.name;

        const nameCell = player.image
            ? `
                <div class="roster-name-cell">
                    <img src="${player.image}" alt="${player.name}" class="roster-player-image">
                    <span>${playerName}</span>
                </div>
            `
            : `
                <div class="roster-name-cell">
                    <span>${playerName}</span>
                </div>
            `;

        row.innerHTML = `
            <td>${player.number}</td>
            <td>${nameCell}</td>
            <td>${player.position}</td>
            <td>${player.height}</td>
            <td>${player.weight}</td>
            <td>${player.year}</td>
            <td>${player.hometown}</td>
        `;

        tableBody.appendChild(row);
    });
}

function getSortedRoster(sortType, direction) {
    const sortedRoster = [...roster];

    sortedRoster.sort((a, b) => {
        let comparison = 0;

        if (sortType === "lastName") {
            comparison = a.lastName.localeCompare(b.lastName);
        } else if (sortType === "position") {
            comparison = a.position.localeCompare(b.position) || a.lastName.localeCompare(b.lastName);
        } else if (sortType === "year") {
            comparison = (yearOrder[a.year] - yearOrder[b.year]) || a.lastName.localeCompare(b.lastName);
        }

        return direction === "asc" ? comparison : -comparison;
    });

    return sortedRoster;
}

function updateSortHeaderStyles() {
    const buttons = document.querySelectorAll(".sort-header-btn");

    buttons.forEach((button) => {
        button.classList.remove("active-sort");
        button.textContent = button.textContent.replace(" ↑", "").replace(" ↓", "");
    });

    let activeButton = null;

    if (currentSort === "lastName") activeButton = document.getElementById("sortNameBtn");
    if (currentSort === "position") activeButton = document.getElementById("sortPositionBtn");
    if (currentSort === "year") activeButton = document.getElementById("sortYearBtn");

    if (activeButton) {
        activeButton.classList.add("active-sort");
        activeButton.textContent += currentDirection === "asc" ? " ↑" : " ↓";
    }
}

function sortRoster(sortType) {
    if (currentSort === sortType) {
        currentDirection = currentDirection === "asc" ? "desc" : "asc";
    } else {
        currentSort = sortType;
        currentDirection = "asc";
    }

    const sortedRoster = getSortedRoster(currentSort, currentDirection);
    renderRoster(sortedRoster);
    updateSortHeaderStyles();
}

document.addEventListener("DOMContentLoaded", () => {
    loadRosterData();

    const sortButtons = document.querySelectorAll(".sort-header-btn");
    sortButtons.forEach((button) => {
        button.addEventListener("click", () => {
            sortRoster(button.dataset.sort);
        });
    });
});