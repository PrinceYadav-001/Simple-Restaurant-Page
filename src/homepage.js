import imgPath from "./images/chicken.png";

function addBackImg() {
    document.body.style.backgroundImage = `url('${imgPath}')`;
}

function removeBackImg() {
    document.body.style.backgroundImage = "none";
}

function Title() {
    const title = document.createElement("h1");
    title.classList.add("resto-name");
    title.innerText = "SouthBlue Restaurant";

    return title;
}

function TextContent(parentDiv) {
    const textContent = document.createElement("div");
    textContent.classList.add("text-content");

    const slogan = document.createElement("div");
    slogan.classList.add("slogan");
    slogan.innerText = "Taste Redefined.";

    const details = document.createElement("div");
    details.classList.add("details");
    details.innerText = "Savor the Rich Flavors crafted by our world-class chefs.";

    textContent.appendChild(slogan);
    textContent.appendChild(details);

    return textContent;
}

function createHomePage() {
    addBackImg();
    const title = Title();
    const textContent = TextContent();

    const container = document.querySelector("#content");
    container.appendChild(title);
    container.appendChild(textContent);
}

export {createHomePage};