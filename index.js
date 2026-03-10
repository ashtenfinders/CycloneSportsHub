// index.js

const dataPath = "data/data.json";

let featuredVideo = "";
let upcomingGames = [];

async function loadHomePageData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();
        featuredVideo = data.home.featuredGameVideo;
        upcomingGames = data.home.upcomingGames;




        

        renderVideo();
        renderUpcomingGames();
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
        if (count == 0)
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

document.addEventListener("DOMContentLoaded", () => {
    loadHomePageData();


});

    







