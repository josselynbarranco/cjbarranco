(() => {
  const figure = document.getElementById("experiment-design");
  const schedule = figure.querySelector(".schedule");
  const controls = figure.querySelector(".wave-interactive");
  const wave = controls.querySelector("select");
  const grid = controls.querySelector(".city-grid");

  function showWave() {
    const cards = Array.from(schedule.querySelectorAll("tbody tr"), row => {
      const card = document.createElement("div");
      card.className = "city-card";
      const city = document.createElement("strong");
      city.textContent = row.cells[0].textContent;
      const pair = document.createElement("span");
      pair.className = "profile-pair";
      for (const code of row.cells[1 + Number(wave.value)].textContent.split(" · ")) {
        const profile = document.createElement("span");
        profile.className = "profile-code";
        profile.textContent = code;
        pair.append(profile);
      }
      card.append(city, pair);
      return card;
    });
    grid.replaceChildren(...cards);
  }

  showWave();
  wave.addEventListener("change", showWave);
  controls.hidden = false;
  schedule.hidden = true;
})();
