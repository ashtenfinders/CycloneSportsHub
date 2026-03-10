// authors.js
const dataPath = "../data/data.json";
let authors = [];






async function loadAuthorsData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();
        authors = data.authors;


        renderTeam();
    } catch (error) {
        console.error("Error loading Authors data:", error);
    }
}


function renderTeam()
{




}


document.addEventListener("DOMContentLoaded", () => {
    loadAuthorsData();
});
