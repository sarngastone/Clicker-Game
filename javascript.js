let money = 0
let moneyGain = 1
let moneyMultiplier = 1

const twoPerClick = document.querySelector("#twoPerClick");
const tenPerClick = document.querySelector("#tenPerClick");
const hundredPerClick = document.querySelector("#hundredPerClick");
const fiveHundredPerClick = document.querySelector("#fiveHundredPerClick");

const xTwoPointFive = document.querySelector("#xTwoPointFive");

const moneyButton = document.querySelector("#moneyButton");
/*moneyButton.addEventListener("click", () => {
  moneyButton.style.cssText = "background: DarkGreens;"
});*/

const win = document.querySelector("#Win");

const moneyCounter = document.querySelector("#moneyCounter");
moneyCounter.textContent = '$' + money

function getMoney() {
    const moneyButton = document.querySelector("#moneyButton");
    money = (moneyGain * moneyMultiplier) + money
    moneyCounter.textContent = '$' + money
}

function increaseMoneyPerClick(cost, increase, id) {
    if (cost <= money) {
        if (increase > moneyGain) {
            moneyGain = increase
            id.style.cssText = "background: brown;";
            money = money - cost
            moneyCounter.textContent = '$' + money
        }else{
            alert("You have already bought this upgrade.")
        }
    }else{
        alert("Not enough Money! This Upgrade Costs " + '$' + cost)
    }
}

function increaseMultiplierPerClick(cost, increase, id) {
    if (cost <= money) {
        if (increase > moneyMultiplier) {
            moneyMultiplier = increase
            id.style.cssText = "background: brown;";
            money = money - cost
            moneyCounter.textContent = '$' + money
        }else{
            alert("You have already bought this upgrade.")
        }
    }else{
        alert("Not enough Money! This Upgrade Costs " + '$' + cost)
    }
}

function youWin(cost) {
    if (cost <= money) {
        alert("YOU WIN!!")
    }else{
        alert("Not Enough Money! You need $1000000 to buy.")
    }
}