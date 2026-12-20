import chausserImg from "./images/Chicken-Chasseur.jpeg";
import duckImg from "./images/duck-a-l'orange.jpg";
import ramenImg from "./images/ramen2.jpeg";
import cottaImg from "./images/Vanilla-Panna-Cotta.jpeg";

function createTitle() {
    let title = document.createElement("div");
    title.classList.add("menu-title");
    title.innerText = "Explore Our Menu";

    return title;
}

function createDetail() {
    let detail = document.createElement("div");
    detail.classList.add("menu-detail");
    detail.innerText = "Explore our menu featuring fresh ingredients, delicious dishes, and unorgettable flavors crafted for every dining experience.";

    return detail;
}

function createCard(className, foodName, imagePath) {
    let cardDiv = document.createElement("div");
    cardDiv.classList.add("food-card");
    cardDiv.classList.add(className);

    let overlay = document.createElement("div");
    overlay.classList.add("food-overlay");
    overlay.innerText = foodName;

    cardDiv.appendChild(overlay);

    let image = document.createElement("img");
    image.classList.add("food-img");
    image.src = imagePath;

    cardDiv.appendChild(image);

    return cardDiv;
}

function createCardRow() {
    let container = document.createElement("div");
    container.classList.add("menu-img-container");

    let chausser = createCard("chassuer-card", "Chicken Chausser", chausserImg);
    let duck = createCard("duck-card", "Duck a l'orange", duckImg);
    let ramen = createCard("ramen-card", "Ramen", ramenImg);
    let cotta = createCard("cotta-card", "Vanilla Panna Cotta", cottaImg);

    container.appendChild(chausser);
    container.appendChild(duck);
    container.appendChild(ramen);
    container.appendChild(cotta);

    return container;
}

function createMenuPage() {
    let content = document.querySelector("#content");

    let title = createTitle();
    let detail = createDetail();
    let cardRow = createCardRow();

    content.appendChild(title);
    content.appendChild(detail);
    content.appendChild(cardRow);

    console.log("done");

}

export {createMenuPage};