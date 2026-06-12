const projectList = document.getElementById("projectList");
const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

async function loadProjects() {
  let response;

  try {
    response = await fetch("/api/projects");
  } catch (error) {
    response = await fetch("data/projects.json");
  }

  if (!response.ok) {
    response = await fetch("data/projects.json");
  }

  const projects = await response.json();

  projectList.innerHTML = projects
    .map((project) => {
      return `
        <article class="project-card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <small>${project.tech}</small>
        </article>
      `;
    })
    .join("");
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const contactData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contactData)
    });

    const result = await response.json();
    formResult.textContent = result.message || result.error;
    formResult.style.color = result.success ? "green" : "crimson";

    if (result.success) {
      contactForm.reset();
    }
  } catch (error) {
    formResult.textContent = `Thanks ${contactData.name}! Your message is ready to send.`;
    formResult.style.color = "green";
    contactForm.reset();
  }
});

loadProjects();
