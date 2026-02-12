// Form Submit
let Form = document.querySelector("form");
Form.addEventListener('submit', (e) => {
    e.preventDefault();
    let task = document.querySelector(".Task").value.trim();
    let task_To_Do = document.querySelector(".Task-To-DO").value.trim();
    if (!task || !task_To_Do) {
        alert("Please fill in both fields.");
        return;
    }
    let Trip_Detail = {
        Task: task,
        Task_To_Do: task_To_Do
    };
    let trips = JSON.parse(localStorage.getItem("myTrips")) || [];
    trips.push(Trip_Detail);
    localStorage.setItem("myTrips", JSON.stringify(trips));
    displayData();
    // Clear input fields
    document.querySelector(".Task").value = "";
    document.querySelector(".Task-To-DO").value = "";
})
// Display data on page load
window.addEventListener("DOMContentLoaded", function () {
    displayData();
});

function displayData() {
    let trips = JSON.parse(localStorage.getItem("myTrips")) || [];
    let Trip_Data = document.querySelector("#Trip_Data");
    Trip_Data.innerHTML = trips.map((data, index) => `
        <tr>
            <td>${data.Task}</td>
            <td>${data.Task_To_Do}</td>
            <td><button onclick="deleteTrip(${index})">Delete</button></td>
        </tr>
    `).join('');
}

// Delete trip by index
function deleteTrip(index) {
    let trips = JSON.parse(localStorage.getItem("myTrips")) || [];
    trips.splice(index, 1);
    localStorage.setItem("myTrips", JSON.stringify(trips));
    displayData();
}

// Make deleteTrip globally accessible
window.deleteTrip = deleteTrip;

