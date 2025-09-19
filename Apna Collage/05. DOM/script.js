//Qs. Crea a H2 heading element with the text - "Hello Javascript". 
//Apend "from Apna college students" to this text using JS.

let append = document.getElementsByTagName("h2")[0];
append.innerText += " from Apna college students";

//Qs. Create 3 divs with common class name - "box". 
//Access them & add some unique text to each of them.

let access = document.getElementsByClassName("box");
let idx = 1;
for (div of access){
div.innerText = `This is the box of ${idx}`;
idx ++;
}

//ChatGPT Projects
//click button to change background color

let btn = document.querySelector("button");
btn.onclick = function(){
    document.body.style.backgroundColor = "aqua";
}

//or

// btn.addEventListener("click", function(){
//     document.body.style.backgroundColor = "aqua";
// })

// Give a word to user with prompt & Show it in h2 element.

let Input = prompt("Enter a word: ");
let show = document.querySelector("h2");
show.innerText = 'Your Entered word is: '+ Input;
show.style.color = "red";
