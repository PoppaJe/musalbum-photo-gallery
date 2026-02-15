function upDate(preview){
    console.log("Hovered " + preview.alt);
    const div = document.getElementById("image");
    div.innerHTML = preview.alt;
    div.style.backgroundImage = "url('" + preview.src + "')";
    }



function unDo(){
    const div = document.getElementById("image");
    div.style.backgroundImage = "url('')";
    div.innerHTML = "Hover over an image below to display here.";
    }

function addTabFocus() {
    console.log("Website Loaded... Inserting tabindex"); 
    const images = document.querySelectorAll(".preview");
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Successfully inserted to image", i);
    }
}