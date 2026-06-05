const urlParams = new URLSearchParams(window.location.search);
const ci = urlParams.get('ci');
const lang = urlParams.get('lang') || 'ES';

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

    document.querySelector("footer").innerHTML = config.copyRight;

    const performSearch = () => {
        window.location.href = `index.html?lang=${lang}&search=${encodeURIComponent(searchInput.value)}`;
    };

    const searchForm = document.querySelector(".search-form");
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        performSearch();
    });

    searchFormBtn.addEventListener("click", performSearch);

    if (ci) {
        const profileScript = document.createElement("script");
        profileScript.type = "text/javascript";
        profileScript.src = `${ci}/profile.json`;
        document.head.appendChild(profileScript);

        profileScript.onload = () => {
            document.title = profile.name;
            document.querySelector(".profile-card-right h1").textContent = profile.name;
            document.querySelector(".bio").textContent = profile.description;

            const emailLink = document.querySelector(".contact a");
            emailLink.href = `mailto:${profile.email}`;
            emailLink.textContent = profile.email;

            document.querySelector("picture source").srcset = `${profile.ci}/${profile.ci}Big${profile.image_ext}`;

            const img = document.querySelector("picture img");
            img.src = `${profile.ci}/${profile.ci}Small${profile.image_ext}`;
            img.alt = profile.name;

            const detailRows = document.querySelectorAll(".detail-row");

            detailRows[0].querySelector(".label").textContent = config.color + ":";
            detailRows[0].querySelector(".value").textContent = profile.color;

            const bookLabelText = profile.book.length === 1 ? config.book[0] : config.book[1];
            detailRows[1].querySelector(".label").textContent = bookLabelText + ":";
            detailRows[1].querySelector(".value").textContent = profile.book.join(", ");

            const musicLabelText = profile.music.length === 1 ? config.music[0] : config.music[1];
            detailRows[2].querySelector(".label").textContent = musicLabelText + ":";
            detailRows[2].querySelector(".value").textContent = profile.music.join(", ");

            const vgLabelText = profile.video_game.length === 1 ? config.video_game[0] : config.video_game[1];
            detailRows[3].querySelector(".label").textContent = vgLabelText + ":";
            detailRows[3].querySelector(".value").textContent = profile.video_game.join(", ");

            detailRows[4].querySelector(".label").textContent = config.language + ":";
            detailRows[4].querySelector(".value").textContent = profile.language.join(", ");

            document.querySelector(".contact p").textContent = config.email.split("[email]")[0];
        };
    }

    document.querySelector(".menu-icon").addEventListener("click", () => {
        document.querySelector("nav").classList.toggle("menu-open");
    });
};

// this en distintos ámbitos
function mostrarThisGlobal() {
    console.log("Función", this);
}
mostrarThisGlobal();

const mostrarThisFlecha = () => {
    console.log("Función Flecha", this);
};
mostrarThisFlecha();

const objEjemplo = {
    nombre: "Objeto",
    mostrarThis: function () {
        console.log("Método", this);
    }
};
objEjemplo.mostrarThis();