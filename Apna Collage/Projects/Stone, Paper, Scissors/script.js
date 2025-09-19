//Score Variables
let usrScr = 0;
let cmpScr = 0;

//Ping to HTML
const chcs = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const usr = document.querySelector("#usr-scr")
const cmp = document.querySelector("#cmp-scr")


//Generate Computer Move
const genCmpMv = () =>{
    const opt = ["rock", "paper", "scissors"]
    const rI = Math.floor(Math.random() * 3);
    return opt[rI];
}
//User Move ditection
chcs.forEach((chc) => {
    const usrChc = chc.getAttribute("id");
    chc.addEventListener("click", ()=>{
        PlayG(usrChc);
    })
});


//Game Play Function
const PlayG = (usrChc) => {
const cmpchc = genCmpMv()

if(usrChc === cmpchc){
    drGm();
} else{
    let usrWin = true;
    if(usrChc === "rock"){
        usrWin = cmpchc === "paper" ? false : true;
    }else if (usrChc === "paper") {
        usrWin = cmpchc === "scissors" ? false : true;
    } else {
        usrWin = cmpchc === "rock" ? false: true; 
}
        shWin(usrWin);
}
}


//Draw Game
const drGm = () =>{
    msg.innerText = "Draw";
    msg.style.backgroundColor = 'violet';

}

//Winner
const shWin = (usrWin) =>{
if(usrWin === true){
    usrScr++;
    usr.innerText = usrScr;
    msg.innerText = "You Win";
    msg.style.backgroundColor = "aqua";
    msg.style.color = "black";
}else{
    cmpScr++;
    cmp.innerText = cmpScr;
    msg.innerText = "Looser User";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
}
}


