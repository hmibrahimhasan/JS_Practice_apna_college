//Qs. Create a new button element. Give it a text "click me", background color of red and text color of white.
//Inser the button as the first element of body tag.

let btn = document.createElement("button");
btn.innerText = "click me";
btn.style.backgroundColor = "red";
btn.style.border = "none";
btn.style.color = "white";

let body = document.querySelector("body").prepend(btn);

//Qs. create a <p> tag in html, give it a class and some styling.
//Now create a new class in CSS and try to append this class to the <p> element.

let p = document.querySelector(".para");
p.getAttribute("class");
p.classList.add("newpara");

