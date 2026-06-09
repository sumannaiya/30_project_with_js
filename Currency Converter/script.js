const BASE_URL =
  "https://v6.exchangerate-api.com/v6/c3689c6d12baeddebcefdb54/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")


for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    select.append(newOption);

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    }

    if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

const updateFlag = (element) => {
  console.dir(element);
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

  btn.addEventListener("click",(e) => {
  e.preventDefault();
  updateExchangeRate()
});

const updateExchangeRate = async()=>{
   let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amount.value = "1";
    amtVal = 1;
  }
  const URL = `${BASE_URL}/${fromCurr.value}`;
  let response = await fetch(URL);
  let data = await response.json();
  let rateObj = data.conversion_rates;
  let rate = rateObj[toCurr.value]

  let finalAmount = amtVal * rate;
  let finalAmnt = Math.floor(finalAmount)
  // console.log(finalAmnt)

  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
}

window.addEventListener("load",()=>{
  updateExchangeRate()
})