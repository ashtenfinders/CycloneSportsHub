// index.js

const dataPath = "data/data.json";

let featuredVideo = "";
let upcomingGames = [];
let sports = [];

async function loadHomePageData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();
        featuredVideo = data.home.featuredGameVideo;
        upcomingGames = data.home.upcomingGames;
        sports = data.home.sports;




        

        renderVideo();
        renderUpcomingGames();
        renderSports();
    } catch (error) {
        console.error("Error loading home page data:", error);
    }
}

function renderVideo()
{
    videoContainer = document.getElementById("video-container");
    videoContainer.innerHTML +=
    `

        <h4>${featuredVideo.sport} ${featuredVideo.title}</h4>
        <h6>Score: <strong>${featuredVideo.winOrLoss}</strong> ${featuredVideo.score}</h6>
        <h6>Date: ${featuredVideo.date}</h6>
        <div class="ratio ratio-16x9">
            <iframe src="https://www.youtube.com/embed/${featuredVideo.youtubeId}" ></iframe>
        </div>
        

    `;


}
//Only one upcoming game
function renderUpcomingGames()
{
    const carousel = document.querySelector("#carouselRecentGames .carousel-inner");
    carousel.innerHTML = "";

    let count = 0;
    upcomingGames.forEach((game) =>
    {
        const carouselCard = document.createElement("div");
        if (count === 0)
        {
            carouselCard.className = "carousel-item active";
        }
        else
        {
            carouselCard.className = "carousel-item";
        }
        carouselCard.innerHTML = 
        `
        <div id = "recentGame" class="d-flex justify-content-center align-items-center">
            <h4>${game.sport} ${game.marker} ${game.opponent}</h4>
            <h6>Date: ${game.date}</h6>
            <img src="${game.logo}" alt="${game.alt}"  width = "350" height="auto">

        </div>

        `;


        count++;
        carousel.appendChild(carouselCard);
        
    })

    



}

function renderSports()
{
    const sportContainer = document.getElementById("sportsContainer");
    sportContainer.innerHTML = "";

    sports.forEach((sport)=>
    {
        const sportCard = document.createElement("button");
        sportCard.className = "card-button h-100 col-md-6 col-lg-3";
        sportCard.id = sport.id;
        sportCard.style.background = `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4)),url('${sport.image}')`;
        sportCard.style.backgroundSize = "cover";
        sportCard.style.backgroundPosition = "center";
        sportCard.style.backgroundRepeat = "no-repeat";
        sportCard.innerHTML = 
        `
        <div class="sport-card" );"
        \>
        <h2>${sport.name}</h2>   
        </div>
        `;

        sportCard.addEventListener("click", () => {

        if (sport.id === "mbasketball") {
            window.location.href = "./content/basketball.html";
        }

        if (sport.id === "football") {
            window.location.href = "./content/football.html";
        }
        else
        {
            sportCard.setAttribute("data-bs-toggle", "modal");
            sportCard.setAttribute("data-bs-target", "#modal");
            sportCard.click();

        }

        });

        sportContainer.appendChild(sportCard);

    })


}

document.addEventListener("DOMContentLoaded", () => {
    loadHomePageData();

});

    







