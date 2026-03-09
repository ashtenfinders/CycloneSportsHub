const roster = [
    { number: "7", name: "Salahadin Allah", lastName: "Allah", position: "RB", height: "5-11", weight: "222", year: "Jr.", hometown: "La Marque, Texas", image: "../assets/images/SalahadinAllah.png" },
    { number: "56", name: "Colin Amick", lastName: "Amick", position: "OL", height: "6-6", weight: "292", year: "So.", hometown: "Sammamish, Wash.", image: "../assets/images/ColinAmick.jpeg" },
    { number: "96", name: "Chet Andrews", lastName: "Andrews", position: "DE", height: "6-3", weight: "250", year: "Sr.", hometown: "Huntley, Ill.", image: "../assets/images/ChetAndrews.png" },
    { number: "44", name: "Wyatt Archer", lastName: "Archer", position: "S", height: "5-10", weight: "200", year: "Jr.", hometown: "Omaha, Neb.", image: "../assets/images/WyattArcher.png" },
    { number: "2", name: "Braden Awls", lastName: "Awls", position: "S", height: "6-0", weight: "196", year: "Sr.", hometown: "Sylvania, Ohio", image: "../assets/images/BradenAwls.png" },
    { number: "17", name: "Jordyn Bailey", lastName: "Bailey", position: "WR", height: "5-10", weight: "180", year: "Jr.", hometown: "Denton, Texas", image: "../assets/images/JordynBailey.jpeg" },
    { number: "97", name: "Max Baloun", lastName: "Baloun", position: "DT", height: "6-6", weight: "285", year: "Sr.", hometown: "Redfield, S.D.", image: "../assets/images/MaxBaloun.jpeg" },
    { number: "41", name: "Rylan Barnes", lastName: "Barnes", position: "LB", height: "6-3", weight: "235", year: "Jr.", hometown: "Britt, Iowa", image: "../assets/images/RylanBarnes.png" },
    { number: "72", name: "Austin Barrett", lastName: "Barrett", position: "OL", height: "6-6", weight: "320", year: "Jr.", hometown: "St. Charles, Ill.", image: "../assets/images/AustinBarrett.png" },
    { number: "37", name: "Vince Benetti", lastName: "Benetti", position: "TE", height: "6-4", weight: "245", year: "Jr.", hometown: "Adel, Iowa", image: "../assets/images/VinceBenetti.png" },
    { number: "13", name: "Kaleb Bilal-Jones", lastName: "Bilal-Jones", position: "DT", height: "6-1", weight: "312", year: "Fr.", hometown: "Phoenix, Ariz.", image: "../assets/images/KalebJones.webp" },
    { number: "55", name: "Trevor Bindel", lastName: "Bindel", position: "OL", height: "6-5", weight: "300", year: "Fr.", hometown: "Liberty, Mo.", image: "../assets/images/TrevorBindel.png" },
    { number: "48", name: "Jack Bjorn", lastName: "Bjorn", position: "TE", height: "6-7", weight: "270", year: "Sr.", hometown: "Parkville, Mo.", image: "../assets/images/JackBjorn.png" },
    { number: "16", name: "Wyatt Bohm", lastName: "Bohm", position: "QB", height: "6-4", weight: "220", year: "Jr.", hometown: "Mahomet, Ill.", image: "../assets/images/WyattBohm.png" },
    { number: "8", name: "Evan Boyd", lastName: "Boyd", position: "WR", height: "6-3", weight: "208", year: "Jr.", hometown: "East Lansing, Mich.", image: "../assets/images/EvanBoyd.png" },
    { number: "11", name: "Willie Breland III", lastName: "Breland", position: "LB", height: "6-2", weight: "200", year: "Jr.", hometown: "Wiggins, Miss.", image: "../assets/images/WillieBreland.webp" },
    { number: "74", name: "Gavin Broscious", lastName: "Broscious", position: "OL", height: "6-4", weight: "308", year: "Jr.", hometown: "Surprise, Ariz.", image: "../assets/images/GavinBroscious.png" },
    { number: "84", name: "Drew Byrd", lastName: "Byrd", position: "TE", height: "6-5", weight: "225", year: "Fr.", hometown: "Meridian, Idaho", image: "../assets/images/DrewByrd.jpeg" },
    { number: "78", name: "DeAndre Carter", lastName: "Carter", position: "OL", height: "6-4", weight: "345", year: "So.", hometown: "Temecula, Calif.", image: "../assets/images/DeandreCarter.webp" },
    { number: "89", name: "Ty Claiborne", lastName: "Claiborne", position: "WR", height: "6-2", weight: "210", year: "Sr.", hometown: "Lenexa, Kan.", image: "../assets/images/TyClaiborne.jpeg" },
    { number: "18", name: "David Coffey", lastName: "Coffey", position: "CB", height: "6-1", weight: "195", year: "So.", hometown: "Chicago, Ill.", image: "../assets/images/DavidCoffey.jpeg" },
    { number: "86", name: "Ray Coffey", lastName: "Coffey", position: "WR", height: "5-10", weight: "186", year: "Sr.", hometown: "Chicago, Ill.", image: "../assets/images/RayCoffey.webp" },
    { number: "26", name: "Tyrone Cotton III", lastName: "Cotton", position: "CB", height: "6-1", weight: "170", year: "Fr.", hometown: "Chicago, Ill.", image: "../assets/images/TyroneCotton.jpeg" },
    { number: "92", name: "Caden Crawford", lastName: "Crawford", position: "DE", height: "6-4", weight: "265", year: "Sr.", hometown: "Lansing, Kan.", image: "../assets/images/CadenCrawFord.jpeg" },
    { number: "93", name: "Jonah DuPont", lastName: "DuPont", position: "P", height: "5-10", weight: "210", year: "So.", hometown: "Cedar Rapids, Iowa" },
    { number: "8", name: "Tristan Exline", lastName: "Exline", position: "LB", height: "6-1", weight: "215", year: "Sr.", hometown: "China Spring, Texas" },
    { number: "89", name: "Donovan Fitzmaurice", lastName: "Fitzmaurice", position: "DT", height: "6-3", weight: "283", year: "So.", hometown: "St. Louis, Mo." },
    { number: "21", name: "Aiden Flora", lastName: "Flora", position: "RB", height: "6-0", weight: "190", year: "So.", hometown: "Adel, Iowa" },
    { number: "6", name: "Zane Flores", lastName: "Flores", position: "QB", height: "6-3", weight: "215", year: "So.", hometown: "Gretna, Neb." },
    { number: "82", name: "Trevor Fortenberry", lastName: "Fortenberry", position: "WR", height: "6-3", weight: "200", year: "Jr.", hometown: "Brookhaven, Miss." },
    { number: "19", name: "Tyler Fortenberry", lastName: "Fortenberry", position: "TE", height: "6-5", weight: "240", year: "Sr.", hometown: "Brookhaven, Miss." },
    { number: "81", name: "Luke Galer", lastName: "Galer", position: "TE", height: "6-6", weight: "230", year: "Fr.", hometown: "Loomis, Calif." },
    { number: "55", name: "Jace Gilbert", lastName: "Gilbert", position: "DE", height: "6-5", weight: "280", year: "So.", hometown: "Waukesha, Wis." },
    { number: "21", name: "Duhron Goodman", lastName: "Goodman", position: "S", height: "6-0", weight: "185", year: "Sr.", hometown: "Pacoima, Calif." },
    { number: "34", name: "Beau Goodwin", lastName: "Goodwin", position: "LB", height: "6-3", weight: "230", year: "Jr.", hometown: "Kingsley, Iowa" },
    { number: "88", name: "Christian Greenlaw", lastName: "Greenlaw", position: "TE", height: "6-5", weight: "230", year: "Jr.", hometown: "Newport News, Va." },
    { number: "71", name: "Gabriel Greenlee", lastName: "Greenlee", position: "OL", height: "6-7", weight: "305", year: "Sr.", hometown: "Ames, Iowa" },
    { number: "95", name: "Ethan Gurney", lastName: "Gurney", position: "P", height: "6-3", weight: "195", year: "Fr.", hometown: "Adelaide, Australia" },
    { number: "4", name: "Micah Harper", lastName: "Harper", position: "S", height: "5-10", weight: "194", year: "Sr.", hometown: "Chandler, Ariz." },
    { number: "45", name: "Ben Haulmark", lastName: "Haulmark", position: "TE", height: "6-3", weight: "245", year: "Jr.", hometown: "Russellville, Ark." },
    { number: "0", name: "Zaimir Hawk", lastName: "Hawk", position: "DT", height: "6-3", weight: "305", year: "Jr.", hometown: "Hillside, N.J." },
    { number: "91", name: "Blake Hawkins", lastName: "Hawkins", position: "DE", height: "6-4", weight: "240", year: "So.", hometown: "Gretna, Neb." },
    { number: "10", name: "Cash Hayden", lastName: "Hayden", position: "TE", height: "6-6", weight: "245", year: "So.", hometown: "Cincinnati, Ohio" },
    { number: "9", name: "Omari Hayes", lastName: "Hayes", position: "WR", height: "5-9", weight: "170", year: "Jr.", hometown: "Sarasota, Fla." },
    { number: "69", name: "Dontrell Holt", lastName: "Holt", position: "OL", height: "6-5", weight: "315", year: "So.", hometown: "Joplin, Mo." },
    { number: "32", name: "Angelo Jackson", lastName: "Jackson", position: "CB", height: "6-1", weight: "200", year: "So.", hometown: "Davenport, Iowa" },
    { number: "13", name: "Cody Jackson", lastName: "Jackson", position: "WR", height: "6-0", weight: "175", year: "Sr.", hometown: "Richmond, Texas", image: "../assets/images/CodyJackson.png" },
    { number: "2", name: "Jayden Jackson", lastName: "Jackson", position: "RB", height: "5-11", weight: "190", year: "Fr.", hometown: "Franklin, Texas" },
    { number: "93", name: "Jack Janikowski", lastName: "Janikowski", position: "DE", height: "6-2", weight: "242", year: "Jr.", hometown: "Fallbrook, Calif." },
    { number: "3", name: "Seth Johnson", lastName: "Johnson", position: "CB", height: "5-10", weight: "161", year: "So.", hometown: "Frisco, Texas" },
    { number: "94", name: "Jake Jones", lastName: "Jones", position: "DT", height: "6-2", weight: "285", year: "Fr.", hometown: "Gilbert, Ariz." },
    { number: "16", name: "Malcolm Jones", lastName: "Jones", position: "S", height: "6-1", weight: "206", year: "Sr.", hometown: "Camilla, Ga." },
    { number: "40", name: "Landon Kalsbeck", lastName: "Kalsbeck", position: "LB", height: "6-2", weight: "215", year: "Fr.", hometown: "Littleton, Colo." },
    { number: "51", name: "Maasai King", lastName: "King", position: "OL", height: "6-4", weight: "310", year: "Sr.", hometown: "Camden, N.J." },
    { number: "97", name: "Kyle Konrardy", lastName: "Konrardy", position: "PK", height: "6-1", weight: "205", year: "Jr.", hometown: "Dubuque, Iowa", image: "../assets/images/KyleKonrardy.png" },
    { number: "99", name: "Bryson Lamb", lastName: "Lamb", position: "DT", height: "6-2", weight: "301", year: "Sr.", hometown: "Bellingham, Wash." },
    { number: "38", name: "Eddie Lemos", lastName: "Lemos", position: "CB", height: "5-10", weight: "195", year: "Sr.", hometown: "Loveland, Colo." },
    { number: "50", name: "Jack Limbaugh", lastName: "Limbaugh", position: "DE", height: "6-3", weight: "230", year: "Fr.", hometown: "Algona, Iowa" },
    { number: "98", name: "Adlai Lounsbury", lastName: "Lounsbury", position: "PK/P", height: "6-4", weight: "183", year: "Fr.", hometown: "Van Meter, Iowa" },
    { number: "60", name: "Jacob Lyftogt", lastName: "Lyftogt", position: "LS", height: "5-11", weight: "225", year: "Jr.", hometown: "Waunakee, Wis." },
    { number: "77", name: "Caden Maas", lastName: "Maas", position: "OL", height: "6-5", weight: "305", year: "Jr.", hometown: "Watertown, Wis." },
    { number: "43", name: "Caden Matson", lastName: "Matson", position: "S", height: "6-0", weight: "205", year: "Sr.", hometown: "Humboldt, Iowa" },
    { number: "36", name: "Brody Miller", lastName: "Miller", position: "S", height: "6-1", weight: "178", year: "Fr.", hometown: "Shakopee, Minn." },
    { number: "25", name: "Easton Miller", lastName: "Miller", position: "RB", height: "6-1", weight: "225", year: "Jr.", hometown: "Ankeny, Iowa" },
    { number: "5", name: "Connor Moberly", lastName: "Moberly", position: "QB", height: "6-4", weight: "220", year: "So.", hometown: "Altoona, Iowa" },
    { number: "52", name: "Ka’Mori Moore", lastName: "Moore", position: "DT", height: "6-1", weight: "320", year: "Fr.", hometown: "Lee’s Summit, Mo." },
    { number: "54", name: "Cade Myer", lastName: "Myer", position: "OL", height: "6-2", weight: "305", year: "Sr.", hometown: "Frisco, Texas" },
    { number: "5", name: "Beni Ngoyi", lastName: "Ngoyi", position: "CB", height: "6-4", weight: "200", year: "Jr.", hometown: "Lincoln, Neb." },
    { number: "11", name: "Dominic Overby", lastName: "Overby", position: "WR", height: "6-5", weight: "200", year: "So.", hometown: "West Jordan, Utah" },
    { number: "4", name: "Carter Pabst", lastName: "Pabst", position: "WR", height: "6-1", weight: "194", year: "So.", hometown: "Wichita, Kan." },
    { number: "22", name: "Ryver Peppers", lastName: "Peppers", position: "RB", height: "5-11", weight: "205", year: "Fr.", hometown: "Independence, Mo." },
    { number: "39", name: "AJ Petersen", lastName: "Petersen", position: "RB", height: "6-1", weight: "225", year: "Jr.", hometown: "Long Grove, Iowa" },
    { number: "0", name: "Cameron Pettaway", lastName: "Pettaway", position: "RB", height: "5-10", weight: "175", year: "So.", hometown: "Farmington Hills, Mich." },
    { number: "70", name: "Gavin Proudfoot", lastName: "Proudfoot", position: "OL", height: "6-7", weight: "300", year: "Sr.", hometown: "Dresbach, Minn." },
    { number: "90", name: "Jareb Ramos", lastName: "Ramos", position: "DT", height: "6-4", weight: "287", year: "Sr.", hometown: "Centennial, Colo." },
    { number: "1", name: "Jaylen Raynor", lastName: "Raynor", position: "QB", height: "6-0", weight: "202", year: "Sr.", hometown: "Winston-Salem, N.C.", image: "../assets/images/JaylenRaynor.png" },
    { number: "23", name: "Carson Robbins", lastName: "Robbins", position: "WR", height: "6-0", weight: "195", year: "So.", hometown: "Altoona, Iowa" },
    { number: "85", name: "Keaton Roskop", lastName: "Roskop", position: "TE", height: "6-3", weight: "240", year: "So.", hometown: "Cedar Rapids, Iowa" },
    { number: "33", name: "Damarius Russell", lastName: "Russell", position: "S", height: "5-11", weight: "183", year: "Fr.", hometown: "Waseca, Minn." },
    { number: "65", name: "Garret Rutledge", lastName: "Rutledge", position: "OL", height: "6-7", weight: "315", year: "So.", hometown: "Council Bluffs, Iowa" },
    { number: "29", name: "Torrence “Toe” Sanders", lastName: "Sanders", position: "CB", height: "6-2", weight: "180", year: "Fr.", hometown: "New Orleans, La." },
    { number: "68", name: "Makai Sat", lastName: "Sat", position: "OL", height: "6-2", weight: "345", year: "Jr.", hometown: "Santa Maria, Calif." },
    { number: "49", name: "Gavin Schieler", lastName: "Schieler", position: "LS", height: "6-4", weight: "220", year: "Fr.", hometown: "Normal, Ill." },
    { number: "7", name: "Sullivan Schlimgen", lastName: "Schlimgen", position: "LB", height: "6-1", weight: "220", year: "So.", hometown: "Sioux Falls, S.D." },
    { number: "46", name: "Caleb Schmidt", lastName: "Schmidt", position: "LS", height: "6-3", weight: "240", year: "Jr.", hometown: "Chaska, Minn." },
    { number: "62", name: "Braden Simonsen", lastName: "Simonsen", position: "OL", height: "6-3", weight: "275", year: "Sr.", hometown: "Ankeny, Iowa" },
    { number: "9", name: "Jaheim Singletary", lastName: "Singletary", position: "CB", height: "6-2", weight: "201", year: "Sr.", hometown: "Jacksonville, Fla." },
    { number: "63", name: "Braden Smith", lastName: "Smith", position: "OL", height: "6-4", weight: "290", year: "So.", hometown: "Franklin, Texas" },
    { number: "94", name: "Chase Smith", lastName: "Smith", position: "PK", height: "5-10", weight: "210", year: "So.", hometown: "Eldridge, Iowa" },
    { number: "31", name: "Montreze Smith Jr.", lastName: "Smith", position: "LB", height: "5-11", weight: "204", year: "So.", hometown: "Carrollton, Ga." },
    { number: "20", name: "Trillion Sorrell", lastName: "Sorrell", position: "CB", height: "6-1", weight: "170", year: "Fr.", hometown: "Bloomington, Minn." },
    { number: "12", name: "Ethan Stecker", lastName: "Stecker", position: "LB", height: "6-4", weight: "210", year: "Fr.", hometown: "Spirit Lake, Iowa" },
    { number: "6", name: "Drew Surges", lastName: "Surges", position: "S", height: "6-1", weight: "205", year: "Jr.", hometown: "Chicago, Ill." },
    { number: "98", name: "Malaki Ta’ase", lastName: "Ta’ase", position: "DE", height: "6-2", weight: "265", year: "Jr.", hometown: "Mesa, Ariz." },
    { number: "79", name: "Jake Taylor", lastName: "Taylor", position: "OL", height: "6-6", weight: "313", year: "Jr.", hometown: "Las Vegas, Nev." },
    { number: "88", name: "Isaac Terrell", lastName: "Terrell", position: "DE", height: "6-2", weight: "247", year: "Sr.", hometown: "Lehi, Utah", image: "../assets/images/IsaacTerrell.png" },
    { number: "44", name: "Trey Verdon", lastName: "Verdon", position: "DE", height: "6-1", weight: "250", year: "Fr.", hometown: "Hamilton, Ohio" },
    { number: "87", name: "Jordan Vyborny", lastName: "Vyborny", position: "TE", height: "6-5", weight: "240", year: "Fr.", hometown: "Rockford, Ill." },
    { number: "1", name: "Keyon Washington", lastName: "Washington", position: "CB", height: "6-1", weight: "185", year: "So.", hometown: "Waldorf, Md." },
    { number: "80", name: "Malcolm Watkins", lastName: "Watkins", position: "WR", height: "6-0", weight: "185", year: "Fr.", hometown: "Bakersfield, Calif." },
    { number: "17", name: "Connor Welsch", lastName: "Welsch", position: "S", height: "6-2", weight: "200", year: "So.", hometown: "Ankeny, Iowa" },
    { number: "10", name: "Carson Willich", lastName: "Willich", position: "LB", height: "6-1", weight: "225", year: "Sr.", hometown: "Blue Springs, Mo." },
    { number: "66", name: "Derek Worden", lastName: "Worden", position: "OL", height: "6-5", weight: "270", year: "Fr.", hometown: "Queen Creek, Ariz." },
    { number: "83", name: "Sam Zelenovich", lastName: "Zelenovich", position: "WR", height: "6-1", weight: "195", year: "Fr.", hometown: "Altoona, Iowa" }
];

const yearOrder = {
    "Fr.": 1,
    "So.": 2,
    "Jr.": 3,
    "Sr.": 4
};

let currentSort = "lastName";
let currentDirection = "asc";

function renderRoster(data) {
    const tableBody = document.getElementById("rosterTableBody");
    tableBody.innerHTML = "";

    data.forEach((player) => {
        const row = document.createElement("tr");

        const nameCell = player.image
            ? `
                <div class="roster-name-cell">
                    <img src="${player.image}" alt="${player.name}" class="roster-player-image">
                    <span>${player.name}</span>
                </div>
            `
            : `
                <div class="roster-name-cell">
                    <span>${player.name}</span>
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

    if (currentSort === "lastName") {
        activeButton = document.getElementById("sortNameBtn");
    } else if (currentSort === "position") {
        activeButton = document.getElementById("sortPositionBtn");
    } else if (currentSort === "year") {
        activeButton = document.getElementById("sortYearBtn");
    }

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
    const initialRoster = getSortedRoster(currentSort, currentDirection);
    renderRoster(initialRoster);
    updateSortHeaderStyles();

    const sortButtons = document.querySelectorAll(".sort-header-btn");
    sortButtons.forEach((button) => {
        button.addEventListener("click", () => {
            sortRoster(button.dataset.sort);
        });
    });
});