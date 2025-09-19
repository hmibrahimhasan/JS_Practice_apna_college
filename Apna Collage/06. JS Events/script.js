//Qs. Create a toggle button that changes the screen to dark-mode when clicked and light-mode when clicked again.
let current = "Light";
let body = document.querySelector("body");
let btn = document.querySelector("#mode");
let para = document.querySelector("p");

btn.addEventListener("click", ()=> {
    if (current === "Light"){
        current = "dark";
        body.classList.add("dark");
        body.classList.remove("white")
    }else{
        current = "Light";
        body.classList.add("white")
        body.classList.remove("dark");
    }
    console.log(current);
})

//Simple DOM Manupulation
para.addEventListener("mouseover", () =>{
    para.remove();
})
