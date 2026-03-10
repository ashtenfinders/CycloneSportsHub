// index.js
const dataPath = "../data/data.json";

let featuredVideo = [];
let upcomingGames = [];

async function loadHomePageData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();
        featuredVideo = data.home.featuredGameVideo;



        

        //renderPlayers();
        //renderSchedule();
    } catch (error) {
        console.error("Error loading home page data:", error);
    }
}







