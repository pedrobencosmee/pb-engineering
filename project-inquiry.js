(function () {
  "use strict";
  const form = document.getElementById("project-inquiry");
  if (!form) return;
  const note = document.getElementById("inquiry-note");
  const email = "pedrobencosmevillar@outlook.com";
  const field = (data, key) => String(data.get(key) || "").trim();
  const singleLine = (value) => value.replace(/[\r\n\u0000-\u001f\u007f]+/g, " ");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const project = singleLine(field(data, "project"));
    const location = singleLine(field(data, "location"));
    if (!project || !location) {
      note.textContent = "Enter the project name and location.";
      return;
    }
    const system = field(data, "system");
    if (!["Fire sprinkler", "Fire alarm", "Fire sprinkler and fire alarm"].includes(system)) {
      note.textContent = "Choose the fire protection system.";
      return;
    }
    const deadline = singleLine(field(data, "deadline"));
    const details = field(data, "details").replace(/\u0000/g, "");
    const subject = encodeURIComponent("PB Engineering inquiry: " + project);
    const body = encodeURIComponent([
      "Hi Pedro,", "", "I'd like a quote for the following project:", "",
      "Project: " + project, "Location: " + location, "System: " + system,
      "Target submittal: " + (deadline || "Not specified"),
      "Scope: " + (details || "To be discussed"), "", "Thank you"
    ].join("\r\n"));
    note.textContent = "Review the email in your mail app and attach plans there. If it didn't open, use Email Directly.";
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  });
  form.hidden = false;
})();
