let visits = localStorage.getItem("visits") || 0;
let clicks = localStorage.getItem("clicks") || 0;
let startTime = Date.now();

document.getElementById("visits").innerText = visits;
document.getElementById("clicks").innerText = clicks;

// Page visit count
visits++;
localStorage.setItem("visits", visits);
document.getElementById("visits").innerText = visits;

// Button click tracking
document.getElementById("actionBtn").addEventListener("click", () => {
  clicks++;
  localStorage.setItem("clicks", clicks);
  document.getElementById("clicks").innerText = clicks;
});

// Session time tracking
setInterval(() => {
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  document.getElementById("time").innerText = seconds + "s";
}, 1000);

// Reset statistics
function resetStats() {
  localStorage.clear();
  location.reload();
}
