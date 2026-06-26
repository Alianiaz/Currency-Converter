const URL = "https://open.er-api.com/v6/latest";
  

const dropdowns = document.querySelectorAll(".dropdown select");
const button = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

window.addEventListener("load", () =>{
   updateExchangeRate();
});

for(let select of dropdowns){
       for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if(select.name === "to" && currCode === "PKR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
       }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

button.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchangeRate();
});

   const updateExchangeRate = async () =>{
    let amount = document.querySelector(".amount input");
    let amtVal =  amount.value; 
    if(amtVal  === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
 const finalURL = `${URL}/${fromCurr.value }`;
 const response = await fetch (finalURL);
    const data = await response.json();
    const rate = data.rates[toCurr.value];

     let finalAmount = amtVal * rate;
     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    
   }  