// Predefined list of activities (JSON-based) [cite: 26]
const activities = [
    { id: 1, name: "HTML Basics", desc: "Complete the tags tutorial", status: "Pending" },
    { id: 2, name: "CSS Flexbox", desc: "Build a responsive navbar", status: "Pending" },
    { id: 3, name: "JS Functions", desc: "Practice arrow functions", status: "Pending" },
    { id: 4, name: "Project Ideation", desc: "Write Level-1 documentation", status: "Pending" }
];

const listContainer = document.getElementById('activity-list');
const progressText = document.getElementById('progress-summary');

function renderActivities() {
    listContainer.innerHTML = '';
    let completedCount = 0;

    activities.forEach(activity => {
        if (activity.status === "Completed") completedCount++;

        const card = document.createElement('div');
        card.className = 'activity-item';
        card.innerHTML = `
            <div class="activity-info">
                <h4>${activity.name}</h4> <p>${activity.desc}</p> </div>
            <button 
                class="status-btn ${activity.status.toLowerCase()}" 
                onclick="markComplete(${activity.id})">
                ${activity.status} </button>
        `;
        listContainer.appendChild(card);
    });

    // Update Progress Summary [cite: 33]
    progressText.innerText = `${completedCount} out of ${activities.length} activities completed`;
}

// Function to mark activity as completed [cite: 27]
function markComplete(id) {
    const activity = activities.find(a => a.id === id);
    if (activity && activity.status === "Pending") {
        activity.status = "Completed";
        renderActivities();
    }
}

// Initial Load
renderActivities();