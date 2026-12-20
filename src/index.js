import "./style.css";

import { createHomePage } from "./homepage.js";
import { createMenuPage } from "./menupage.js";
import { createLocationsPage } from "./locationspage.js";
import { createAboutPage } from "./aboutpage.js";

function reset() {
    const content = document.querySelector("#content");
    content.innerText = "";
    document.body.style.backgroundImage = "none";
}


function Init() {
    const navbar = document.querySelector(".navbar");

    const homeBtn = document.querySelector(".home-btn");
    const menuBtn = document.querySelector(".menu-btn");
    const locationsBtn = document.querySelector(".locations-btn");
    const aboutBtn = document.querySelector(".about-btn");

    homeBtn.addEventListener("click", () => {
        reset();
        createHomePage();
        console.log("HomePage is here");
    });

    menuBtn.addEventListener("click", () => {
        reset();
        createMenuPage();
        console.log("MenuPage is here");
    });

    locationsBtn.addEventListener("click", () => {
        reset();
        createLocationsPage();
        console.log("LocationsPage is here");
    });

    aboutBtn.addEventListener("click", () => {
        reset();
        createAboutPage();
        console.log("AboutPage is here");
    });
}

Init();