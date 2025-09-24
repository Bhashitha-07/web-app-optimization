// Dark mode toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Contact form validation
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in all fields.";
    status.style.color = "red";
  } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    status.textContent = "Please enter a valid email address.";
    status.style.color = "red";
  } else {
    status.textContent = "Message sent successfully ✅";
    status.style.color = "green";
    form.reset();
  }
});
