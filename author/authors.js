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
    const container = document.getElementById("authorsRow");
    container.innerHTML = "";
    authors.forEach(author => {

        const section = document.createElement("section");
        section.className = "col-12 col-sm-6 col-lg-6";
        section.innerHTML = 
        `
        
        <div class="card h-100 shadow-sm product-card">
            <img src="${author.photo}"
                 class="card-img-top"
                 alt="${author.name}">
            <div class="card-body d-flex flex-column gap-3">
              <h2 class="h5 card-title align-self-center">${author.name}</h2>
              <p class="card-text text-secondary">${author.description}</p>
              <div class="mt-auto d-flex justify-content-between align-items-center">
                <span><em>Reach me at: ${author.email}</em></span>
                </div>
                </div>
            </div>
        `;

        container.appendChild(section);

        
    });




}


document.addEventListener("DOMContentLoaded", () => {
    loadAuthorsData();
});
