const guideMessages = {
  home: ["Welcome back!", "Time to relax?<br />I’ll keep an eye on things while you enjoy the hot tub."],
  work: ["Ready to work?", "Your devices are synced.<br />Let’s make today productive."],
  school: ["Learning mode!", "I’m ready to explain, plan, and help you study."],
  settings: ["You’re in control.", "Adjust your devices, privacy, and personal preferences."],
  help: ["How can I help?", "Ask me anything. Your data stays local unless you choose otherwise."]
};

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const [title, message] = guideMessages[button.dataset.view];
    document.querySelector("#guide-title").textContent = title;
    document.querySelector("#guide-message").innerHTML = message;
  });
});

document.querySelectorAll(".dress-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".dress-card").forEach((card) => card.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#feature-preview").dataset.dress = button.dataset.dress;
  });
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.action === "inventory") {
      document.querySelector("#customizer").classList.toggle("open");
      document.querySelector("#panel-title").textContent = "Sundress Options";
      return;
    }
    if (button.dataset.action === "scan") {
      document.querySelector("#power-status").textContent = "Scanning";
      setTimeout(() => {
        document.querySelector("#power-status").textContent = "Good";
        document.querySelector("#guide-title").textContent = "All clear!";
        document.querySelector("#guide-message").innerHTML = "Your systems are secure.<br />No issues found.";
      }, 900);
      return;
    }
    document.querySelector("#guide-title").textContent =
      button.dataset.action === "chat" ? "I’m listening!" : "Control center";
    document.querySelector("#guide-message").innerHTML =
      button.dataset.action === "chat"
        ? "What would you like to do next?"
        : "Choose a system to manage.<br />Everything stays in your hands.";
  });
});
