const urlParams = new URLSearchParams(window.location.search);
const lang = urlParams.get('lang') || 'ES';
const search = urlParams.get('search') || '';

const configScript = document.createElement("script");
configScript.type = "text/javascript";
configScript.src = `conf/config${lang}.json`;
document.head.appendChild(configScript);

configScript.onload = () => {
    const logoLink = document.querySelector(".logo");
    logoLink.innerHTML = `${config.site[0]}<span class="logo-accent">${config.site[1]}</span>${config.site[2]}`;
    logoLink.href = `index.html?lang=${lang}`;
    
    const searchInput = document.getElementById("search");
    searchInput.placeholder = config.name + "...";
    
    const searchFormBtn = document.querySelector(".search-form button");
    searchFormBtn.textContent = config.search;
    
    document.querySelector(".index-section h2").textContent = config.semester;
    document.querySelector("footer").innerHTML = config.copyRight;
    
    const gridContainer = document.querySelector(".grid-container");
    
    const renderProfiles = (query) => {
        gridContainer.innerHTML = "";
        const lowerQuery = query.toLowerCase();
        const filteredProfiles = profiles.filter(profile => profile.name.toLowerCase().includes(lowerQuery));
        
        if (filteredProfiles.length === 0) {
            gridContainer.innerHTML = `<p style="text-align: center; grid-column: 1 / -1; margin-top: 2rem;">${config.noResults.replace("[query]", `<strong>${query}</strong>`)}</p>`;
            return;
        }
        
        filteredProfiles.forEach(profile => {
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
    
    if (search) {
        searchInput.value = search;
    }
    renderProfiles(search);
    
    searchInput.addEventListener("input", (e) => {
        renderProfiles(e.target.value);
    });
    
    const searchForm = document.querySelector(".search-form");
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
    });
    
    document.querySelector(".menu-icon").addEventListener("click", () => {
        document.querySelector("nav").classList.toggle("menu-open");
    });
};
