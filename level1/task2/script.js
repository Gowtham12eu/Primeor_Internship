
const colors = ["#e74c3c", "#2ecc71", "#9b59b6", "#f39c12", "#1b8fa8"];
let colorIndex = 0;

function changeColor() {
  colorIndex = (colorIndex + 1) % colors.length;
  document.getElementById("colorBtn").style.backgroundColor = colors[colorIndex];
}


const hour = new Date().getHours();
let greeting = "";

if (hour < 12) {
  greeting = "Good Morning!";
} else if (hour < 18) {
  greeting = "Good Afternoon!";
} else {
  greeting = "Good Evening!";
}

document.getElementById("greeting").textContent = greeting;


function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").textContent = "Please enter valid numbers!";
    return;
  }

  document.getElementById("result").textContent = "Result: " + (num1 + num2);
}