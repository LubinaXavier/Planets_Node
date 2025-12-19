const tabs = document.querySelectorAll(".tab");
const text = document.getElementById("planetText");
const image = document.getElementById("planetImage");
const source = document.getElementById("sourceLink");
const newImg = document.querySelector(".planet-visual");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelector(".planetDemo")?.remove();

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const type = tab.dataset.type;

    if (type === "overview") {
      text.textContent = planetData.overview.content;
      image.src = planetData.images.planet;
      source.href = planetData.overview.source;
    }

    if (type === "structure") {
      text.textContent = planetData.structure.content;
      image.src = planetData.images.internal;
      source.href = planetData.structure.source;
    }

    if (type === "geology") {
      document.querySelector(".planetDemo")?.remove();
      text.textContent = planetData.geology.content;
      image.src = planetData.images.planet;
      source.href = planetData.geology.source;
      const newImage = document.createElement("img");
      newImage.className = "planetDemo";
      newImage.setAttribute("src",planetData.images.geology);
      newImg.appendChild(newImage);
    }
  });
});
