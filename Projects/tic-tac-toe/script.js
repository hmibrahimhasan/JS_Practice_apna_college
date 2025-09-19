let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".res");
let newbtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");


//turn
let turnX = true;

const pattern = [
    [0, 1, 2], 
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6], 
    [3, 4, 5], 
    [6, 7, 8]
]

boxes.forEach((box) => {
    box.addEventListener("click", ()=>{
        console.log("Clicked")
        if(turnX){
            box.innerText = "X";
            turnX = false;
        }else{
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        winner();
    })
});

const show = () => {
    msg.innerText = turnX ? "O is the winner" : "X is the winner";
    msgContainer.classList.remove("hide");
    disable();
}
const disable = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    })
}
const enable = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    })}


const winner = () => {
    for(let win of pattern){
        let pos1 = boxes[win[0]].innerText;
        let pos2 = boxes[win[1]].innerText;
        let pos3 = boxes[win[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                console.log(pos1 + " is the winner");
                show();
            }
        }
    }
}

const resetGame = () => {  
    turnX = true;
    enable();
    msgContainer.classList.add("hide");}

    newbtn.addEventListener("click", resetGame);
    reset.addEventListener("click", resetGame);
