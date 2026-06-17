/* ==========================
   THEME SYSTEM
========================== */

const themes = {

    blue: {
        primary: "#2563eb",
        secondary: "#60a5fa"
    },

    purple: {
        primary: "#7c3aed",
        secondary: "#a78bfa"
    },

    green: {
        primary: "#16a34a",
        secondary: "#4ade80"
    },

    orange: {
        primary: "#ea580c",
        secondary: "#fb923c"
    },

    dark: {
        primary: "#334155",
        secondary: "#64748b"
    }

};


/* ==========================
   CHANGE THEME
========================== */

function changeTheme(theme){

    document.documentElement.style
    .setProperty(
        "--primary",
        themes[theme].primary
    );

    document.documentElement.style
    .setProperty(
        "--secondary",
        themes[theme].secondary
    );

    updateCode();

}


/* ==========================
   DEVICE SWITCHER
========================== */

function changeDevice(device){

    const frame =
    document.getElementById(
        "preview-frame"
    );

    frame.classList.remove(
        "desktop-view",
        "android-view",
        "iphone-view"
    );

    if(device === "desktop"){

        frame.classList.add(
            "desktop-view"
        );

    }

    if(device === "android"){

        frame.classList.add(
            "android-view"
        );

    }

    if(device === "iphone"){

        frame.classList.add(
            "iphone-view"
        );

    }

}


/* ==========================
   COMPONENT TOGGLE
========================== */

function toggleComponent(id){

    const element =
    document.getElementById(id);

    if(
        element.style.display === "none"
    ){

        element.style.display = "";

    }

    else{

        element.style.display = "none";

    }

    updateCode();

}


/* ==========================
   CODE GENERATOR
========================== */

function updateCode(){

    const navbar =
    document.getElementById("navbar")
    .style.display !== "none";

    const hero =
    document.getElementById("hero")
    .style.display !== "none";

    const cards =
    document.getElementById("cards")
    .style.display !== "none";

    const footer =
    document.getElementById("footer")
    .style.display !== "none";

    let code = "";

    if(navbar){

        code +=
`<nav>
    VisionSync
</nav>

`;

    }

    if(hero){

        code +=
`<section class="hero">
    <h1>Build Faster</h1>
    <p>Consistent UI Design System</p>
</section>

`;

    }

    if(cards){

        code +=
`<section class="cards">

    <div class="card">
        Card 1
    </div>

    <div class="card">
        Card 2
    </div>

    <div class="card">
        Card 3
    </div>

</section>

`;

    }

    if(footer){

        code +=
`<footer>
    © VisionSync
</footer>`;
    }

    document.getElementById(
        "generatedCode"
    ).textContent = code;

}


/* ==========================
   COPY CODE
========================== */

function copyCode(){

    const code =
    document.getElementById(
        "generatedCode"
    ).textContent;

    navigator.clipboard
    .writeText(code);

    alert(
        "Code copied successfully 🚀"
    );

}


/* ==========================
   ACTIVE BUTTON EFFECT
========================== */

const themeButtons =
document.querySelectorAll(
    ".theme-btn"
);

themeButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            themeButtons.forEach(
                button =>
                button.style.outline = "none"
            );

            btn.style.outline =
            "3px solid white";

        }
    );

});


/* ==========================
   STARTUP
========================== */

window.onload = () => {

    updateCode();

};