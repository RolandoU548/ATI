const logo = document.querySelector(".logo");
if (logo && config.site) {
    logo.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
}

const searchInput = document.getElementById("search");
if (searchInput && config.name) {
    searchInput.placeholder = config.name + "...";
}

const searchBtn = document.querySelector(".search-form button");
if (searchBtn && config.search) {
    searchBtn.textContent = config.search;
}

const h2 = document.querySelector(".index-section h2");
if (h2 && config.semester) {
    h2.textContent = config.semester;
}

const footer = document.querySelector("footer");
if (footer && config.copyRight) {
    footer.innerHTML = config.copyRight;
}

const gridContainer = document.querySelector(".grid-container");
profiles.forEach(profile => {
    const card = document.createElement("div");
    card.className = "student-card";

    card.innerHTML = `
            <picture>
                <source media="(min-width: 769px)" srcset="${profile.ci}/${profile.ci}Big${profile.image_ext}">
                <img src="${profile.ci}/${profile.ci}Small${profile.image_ext}" alt="${profile.name}" class="my-profile-img">
            </picture>
            <div class="student-card-info">${profile.name}</div>
        `;

    card.addEventListener("click", () => {
        window.location.href = `profile.html?ci=${profile.ci}`;
    });

    gridContainer.appendChild(card);
});
