const urlParams = new URLSearchParams(window.location.search);
const lang = urlParams.get('lang') || 'ES';

const configScript = document.createElement("script");
configScript.type = "text/javascript";
configScript.src = `conf/config${lang}.json`;
document.head.appendChild(configScript);

configScript.onload = () => {
    const logoLink = document.querySelector(".logo");
    logoLink.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
    logoLink.href = `index.html?lang=${lang}`;
    document.getElementById("search").placeholder = config.name + "...";
    document.querySelector(".search-form button").textContent = config.search;
    document.querySelector(".index-section h2").textContent = config.semester;
    document.querySelector("footer").innerHTML = config.copyRight;
    
    const gridContainer = document.querySelector(".grid-container");
    gridContainer.innerHTML = "";
    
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
            window.location.href = `profile.html?ci=${profile.ci}&lang=${lang}`;
        });
        
        gridContainer.appendChild(card);
    });
};
