function createTitle() {
    const title = document.createElement("div");
    title.classList.add("about-us");
    title.innerText = "About Us"
    
    return title;
}

function createPara() {
    const text = 
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium, repellendus. Sint voluptas laudantium doloribus. Fugit accusamus molestiae, aliquam consequuntur architecto eaque ut tenetur magnam sed ipsa? Amet natus sint labore.\nLorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae harum dolores placeat quam, nam at ea aperiam quisquam autem. Quasi a fugiat suscipit dolor eveniet perferendis illo sunt aspernatur at?";

    const para = document.createElement("p");
    para.classList.add("about-para");
    para.innerText = text;

    return para;
}


function createAboutPage(){
    const title = createTitle();
    const para1 = createPara();
    const para2 = createPara();

    const content = document.querySelector("#content");
    content.appendChild(title);
    content.appendChild(para1);
    content.appendChild(para2);

}

export {createAboutPage};