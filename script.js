// Change this date to the confirmed date and time of the next alumni reunion.
// JavaScript Date months are counted from 0 to 11: 11 means December.
const reunionDate = new Date("2027-12-31T10:00:00");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdownMessage");

function updateCountdown() {
  const now = new Date();
  const difference = reunionDate.getTime() - now.getTime();

  if (difference <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    countdownMessage.textContent = "The reunion date has arrived. Welcome!";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
  countdownMessage.textContent = "Time remaining until the next alumni reunion.";
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Front-end registration form validation and confirmation.
// This demo does not store or send information to a server.
const membershipForm = document.getElementById("membershipForm");
const formMessage = document.getElementById("formMessage");

membershipForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!membershipForm.checkValidity()) {
    membershipForm.reportValidity();
    return;
  }

  const memberName = document.getElementById("fullName").value.trim();
  formMessage.textContent = `Thank you, ${memberName}! Your registration details have been entered successfully in this demo.`;
  membershipForm.reset();
});

// Automatic current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
