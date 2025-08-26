document.getElementById('searchForm').addEventListener('submit', function(e) {
  const destination = document.getElementById('destination').value.trim();
  const date = document.getElementById('date').value;
  const budget = document.getElementById('budget').value;

  if (!destination || !date || !budget || budget <= 0) {
    alert("Please fill out all fields correctly.");
    e.preventDefault();
  } else {
    alert(`Searching trips to ${destination} on ${date} under $${budget}`);
    e.preventDefault();
  }
});

const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const toggleBtn = document.getElementById("darkModeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
