const events = [
    { title: "Basketball Championship", date: "2026-02-05", category: "Sports" },
    { title: "AI Guest Lecture", date: "2026-02-10", category: "Guest Lectures" },
    { title: "Cultural Festival", date: "2026-02-14", category: "Cultural" },
    { title: "Swimming Meet", date: "2026-02-15", category: "Sports" },
    { title: "Data Science Workshop", date: "2026-02-18", category: "Workshops" }
];

const container = document.getElementById("eventContainer");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");

function displayEvents(list) {
    container.innerHTML = "";

    list.forEach(event => {
        container.innerHTML += `
            <div class="event-card">
                <span class="category">${event.category}</span>
                <h3>${event.title}</h3>
                <p>Date: ${event.date}</p>
            </div>
        `;
    });
}

function filterEvents() {
    const searchText = searchBox.value.toLowerCase();
    const selectedCategory = categoryBox.value;

    const filtered = events.filter(event => {
        const matchText = event.title.toLowerCase().includes(searchText);
        const matchCategory = selectedCategory === "All" || event.category === selectedCategory;
        return matchText && matchCategory;
    });

    displayEvents(filtered);
}

searchBox.addEventListener("keyup", filterEvents);
categoryBox.addEventListener("change", filterEvents);

displayEvents(events);
