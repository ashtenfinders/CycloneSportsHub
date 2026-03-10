// basketball.js
const dataPath = "../data/data.json";
let currentPerformance = "";
let teamStats = "";
let roster = [];
let previousGames = [];
let upcomingGames = [];

async function loadBasketballData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();
        currentPerformance = data.basketball.currentPerformance;
        teamStats = data.basketball.teamStats;
        roster = data.basketball.roster;
        previousGames = data.basketball.previousGames;
        upcomingGames = data.basketball.upcomingGames;


        

        renderCurrentPerformance();
        renderRoster();
        renderPreviousGames();
        renderUpcomingGames();

        
    } catch (error) {
        console.error("Error loading football data:", error);
    }
}

function renderCurrentPerformance()
{
    const container = document.getElementById("currentPerformance");
    container.innerHTML = 
    `
    <div  class="container" style="display: flex; justify-content: space-between;">
                <h4>Record: ${currentPerformance.overall}</h4>
                <h4> Conference Record: ${currentPerformance.conf}</h4>
                <h4> Ranking: ${currentPerformance.rank}</h4>
                </div>
            
                <div class="container mt-5" style="display: flex; justify-content: space-between; width: 50%;">
                    <h4>Home: ${currentPerformance.home}</h4>
                    <h4>Away: ${currentPerformance.away}</h4>
                </div>
    
    `;

    const teamstats = document.getElementById("team-stats");
    teamstats.innerHTML = 
    `
        <div class="col-md-6 col-lg-3">
                    <div class="stat-card text-center">
                        <h3>${teamStats.teamTotalPoints}</h3>
                        <p>Team Points Per Game</p>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="stat-card text-center">
                        <h3>${teamStats.teamFreeThrow}</h3>
                        <p>Team Free Throw Percentage</p>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="stat-card text-center">
                        <h3>${teamStats.teamThreePoint}</h3>
                        <p>Team Three Point Percentage</p>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="stat-card text-center">
                        <h3>${teamStats.teamFieldGoal}</h3>
                        <p>Team Field Goal Percentage</p>
                    </div>
                </div>
    `;
    
   

    
}

function renderRoster()
{
    const playerContainer = document.getElementById("playerContainer");
    playerContainer.innerHTML = "";

    roster.forEach((player) => {
        const playerCard = document.createElement("div");
        playerCard.className = "col-md-6 col-lg-3";
        playerCard.innerHTML =
        `
        <div class = "player-card h-100">
                <div class="player-card-100">
                <div class="player-card-top">
                    <h3>${player.name}</h3>
                    <img src="${player.image}" alt="${player.name}" class="player-image">
                </div>
                <p><strong>Number: </strong> ${player.number}</p>
                <p><strong>Year:</strong> ${player.class}</p>
                <p><strong>Position:</strong> ${player.position}</p>
                <p><strong>Height:</strong> ${player.height}</p>
            </div>
            </div>
        
        `;

        playerContainer.appendChild(playerCard);
    
    });
}
function renderUpcomingGames()
{
    const carousel = document.querySelector("#carouselUpcomingGames .carousel-inner");
    carousel.innerHTML = "";
    let count =0;
    upcomingGames.forEach(game=>
    {
        const card = document.createElement("div");
        if (count === 0)
        {
             card.className = "carousel-item active";

        }
        else
        {
            card.className = "carousel-item";
        }
        card.innerHTML= 
        `
        <div class="row w-100 g-5 ">
         <div class ="col-12 ">
            <span class="d-flex justify-content-between w-100">
            <span><strong>${game.marker}</strong> ${game.opponent}</span>
            <span>${game.date}</span>
            </span>
        </div>
        
        <div class="col-12 d-flex justify-content-center ms-4">
            <img src=${game.logo} height="130">

        </div>
        

    </div>

        `;

        carousel.appendChild(card);
        count ++;


    }
    );


}


function renderPreviousGames()
{
    const carousel = document.querySelector("#carouselRecentGames .carousel-inner");
    carousel.innerHTML = "";

    let count = 0;
    previousGames.forEach(game => {
        const card = document.createElement("div");
        if (count === 0)
        {
             card.className = "carousel-item active";

        }
        else
        {
            card.className = "carousel-item";
        }
        card.innerHTML= 
        `
        <div class="row w-100 g-5 ">
         <div class ="col-12 ">
            <span class="d-flex justify-content-between w-100">
            <span><strong>${game.marker}</strong> ${game.opponent}</span>
            <span><strong>${game.result}</strong></span>
            <span>${game.date}</span>
            </span>
        </div>
        
        <div class="col-12 d-flex justify-content-center ms-4">
            <img src=${game.logo} height="130">

        </div>
        

    </div>

        `;
        carousel.appendChild(card);
        count ++;

        
    });

    

}
document.addEventListener("DOMContentLoaded", () => {
    loadBasketballData();
    

    
});