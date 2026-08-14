document.getElementById("year").textContent = new Date().getFullYear();

async function loadServices() {
  const grid = document.getElementById("services-grid");
  try {
    const res = await fetch("/api/services");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    grid.innerHTML = "";
    for (const service of data.services) {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <h3>${service.name}</h3>
        <p>${service.summary}</p>
        <div class="tags">${service.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      `;
      grid.appendChild(card);
    }
  } catch (err) {
    grid.innerHTML = `<p class="loading">Could not load services: ${err.message}</p>`;
  }
}

loadServices();
