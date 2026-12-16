// Shared character-site browser script. Implementation pending for Week 8.
// Complete the specification, test plan, and build plan before implementing.

//=====================================
//AMINA - THE NATURE SCIENTIST
//BIO-INNOVATION DISCOVERY LAB
//=====================================
//1. Selecting HTML elements

const discoveryForm = document.querySelector("#discoveryForm");
const nicknameInput = document.querySelector("#nickname");
const titleSearchInput = document.querySelector("#titleSearch");

const greeting = document.querySelector("#greeting");
const feedback = document.querySelector("#feedback");
const resultCount = document.querySelector("#resultCount");
const missionResults = document.querySelector("#missionResults");

const missionLab = document.querySelector("#mission-lab");

//2 Defining the 3 scientific missions

const missions = [
  {
    title: "The Secret Life of Soil Microbes",
    topic: "Microbial Biofertilizers",
    minutes: 60,
    image: missionLab?.dataset.soilMicrobesImage
  },

  {
    title: "Restoring Soil Through Beneficial Microbes",
    topic: "Soil Regeneration",
    minutes: 90,
    image: missionLab?.dataset.soilRegenerationImage
  },

  {
    title: "Nature's Water Management Strategies",
    topic: "Biomimetic Water Conservation",
    minutes: 45,
    image: missionLab?.dataset.waterConservationImage
  }
];

//Display the mission cards

function displayMissions(missionList) {

  // Clear the previous mission results
  missionResults.replaceChildren();

  // Update the number of matching missions
  resultCount.textContent =
    `${missionList.length} mission(s) found.`;

  // Display a message if there are no matching missions
  if (missionList.length === 0) {
    feedback.textContent = "No missions match your search.";
    return;
  }

  // Create a card for each mission
  for (const mission of missionList) {

    const card = document.createElement("article");
    card.className = "mission-card";

    const image = document.createElement("img");
    image.src = mission.image;
    image.alt = mission.title;
    image.className = "mission-image";

    const heading = document.createElement("h3");
    heading.textContent = mission.title;

    const topic = document.createElement("p");
    topic.textContent = `Topic: ${mission.topic}`;

    const duration = document.createElement("p");
    duration.textContent = `Duration: ${mission.minutes} minutes`;

    // Add the elements to the mission card
    card.append(image, heading, topic, duration);

    // Add the mission card to the results area
    missionResults.append(card);
  }
}


//4. Handle the visitor form submission

if (discoveryForm && missionLab) {

  // Display all three missions when the page first loads
  displayMissions(missions);

  discoveryForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Read and clean the visitor's nickname
    const nickname = nicknameInput.value.trim();

    // Read and clean the optional search term
    const searchTerm = titleSearchInput.value.trim().toLowerCase();

    // Clear previous messages
    greeting.textContent = "";
    feedback.textContent = "";

    // Validate the nickname
    if (nickname === "") {

      feedback.textContent =
        "Please enter your nickname to begin your discovery journey.";

      // Restore all three missions
      displayMissions(missions);

      return;
    }

    // Displaying a personalized greeting
    greeting.textContent =
      `Welcome, ${nickname}! Your discovery journey begins now.`;

    // If the search field is empty, display all missions
    if (searchTerm === "") {

      displayMissions(missions);

      return;
    }

    //5 Searching missions by title

    const matchingMissions = [];

    for (const mission of missions) {

      if (mission.title.toLowerCase().includes(searchTerm)) {

        matchingMissions.push(mission);

      }
    }

    // Display the matching missions
    displayMissions(matchingMissions);

  });

}
