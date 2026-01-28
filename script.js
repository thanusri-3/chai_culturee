// Email submit
document.querySelector(".signup").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! We'll notify you when we launch ☕");
  this.reset();
});

// Countdown Timer
const launchDate = new Date("February 1, 2026 00:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = launchDate - now;

  if (distance < 0) {
    clearInterval(timer);
    document.querySelector(".countdown").innerHTML = "<span>We're Live! ☕</span>";
    return;
  }

  // Calculate time
  const days = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
  const hours = String(Math.floor((distance / (1000 * 60 * 60)) % 24)).padStart(2, "0");
  const minutes = String(Math.floor((distance / (1000 * 60)) % 60)).padStart(2, "0");
  const seconds = String(Math.floor((distance / 1000) % 60)).padStart(2, "0");

  // Update HTML
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}, 1000);

