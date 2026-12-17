const message = document.getElementById("message");
const countEl = document.getElementById("count");
let count = 0;

document.getElementById("greetBtn").addEventListener("click", () => {
  message.textContent = "Hello from Prudentix! 👋";
});

document.getElementById("countBtn").addEventListener("click", () => {
  count++;
  countEl.textContent = count;
  document.title = `Clicks: ${count} | Prudentix`;
  message.textContent = `You clicked ${count} time${count === 1 ? "" : "s"}.`;
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  message.textContent = isDark ? "Dark mode on." : "Light mode on.";
});

let loggedIn = false;
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  loggedIn = !loggedIn;
  loginBtn.textContent = loggedIn ? "Logout" : "Login";
  message.textContent = loggedIn
    ? "You are logged in (demo only)."
    : "You have logged out.";
});

document.getElementById("resetBtn").addEventListener("click", () => {
  count = 0;
  countEl.textContent = count;
  document.body.classList.remove("dark");
  loggedIn = false;
  loginBtn.textContent = "Login";
  message.textContent = "Click a button to get started.";
});
