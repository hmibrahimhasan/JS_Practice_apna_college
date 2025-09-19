const Base_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/';

// ping from html
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fCurr = document.querySelector(".from select");
const tCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for (let select of dropdowns) {
    for (currName in countryList) {
        let nOption = document.createElement('option');
        nOption.innerText = currName;
        nOption.value = currName;
        select.append(nOption);
        if (select.name === "from" && currName === "USD") {
            nOption.selected = true;
        }else if (select.name === "to" && currName === "BDT") {
            nOption.selected = true;
        }
        select.addEventListener("change", (evt) => {
        uptFlag(evt.target);
        });
    }
}

// update Flag
const uptFlag = (element) =>{
    currName = element.value;
    let countryCode = countryList[currName];
    let imgUrl = `https://flagsapi.com/${countryCode}/flat/64.png`;
    element.parentElement.querySelector("img").src = imgUrl;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let aValue = amount.value;
    console.log(aValue);
    if (aValue === "" && aValue < 1) {
        aValue = 1;
        amount.value = '1';
    }
    console.log(fCurr.value, tCurr.value);
    let FURL = `${Base_URL}${fCurr.value.toLowerCase()}/${tCurr.value.toLowerCase()}.json`;
    let Fresponse = await fetch(FURL);
    let Fdata = Fresponse.json();
    console.log(Fdata);
});