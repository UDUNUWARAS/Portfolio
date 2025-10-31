document.addEventListener("DOMContentLoaded", () => {
  const roles = [
    "IT Officer",
    "IoT & AI Developer",
    "Real-Time System Innovator",
    "Software Developer",
  ];

  let index = 0;
  const roleElement = document.getElementById("role-highlight");

  if (!roleElement) {
    console.error("role-highlight element not found");
    return;
  }

  function changeRole() {
    roleElement.textContent = roles[index];
    // restart CSS animation
    roleElement.style.animation = "none";
    void roleElement.offsetWidth; // triggers reflow
    roleElement.style.animation = "fadeIn 1s ease";
    index = (index + 1) % roles.length;
  }

  changeRole(); // show first immediately
  setInterval(changeRole, 5000); // change every 5 seconds
});
