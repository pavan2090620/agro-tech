// Send Data to Backend
const form = document.getElementById('farmerForm');
form.addEventListener('submit', async (e) => {
e.preventDefault();


const data = {
name: document.getElementById('name').value,
soil: document.getElementById('soil').value,
crop: document.getElementById('crop').value
};


const response = await fetch('http://localhost:5000/register', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(data)
});


const result = await response.json();
document.getElementById('msg').innerText = result.message;
});


// Simple AI Crop Advice Demo
function getAdvice() {
const soil = document.getElementById("soilInput").value.toLowerCase();
let advice = "";


if (soil === "red") advice = "Suggested Crops: Groundnut, Millets, Cotton";
else if (soil === "black") advice = "Suggested Crops: Cotton, Soybean, Sunflower";
else if (soil === "loamy") advice = "Suggested Crops: Wheat, Sugarcane, Rice";
else advice = "Enter valid soil type: red/black/loamy";


document.getElementById("advice").innerText = advice;
}