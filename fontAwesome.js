
let plus = document.querySelector(`.fa-plus`);
let five = document.querySelectorAll(".five")


let money = 5;
plus.addEventListener("click", () => {
    
    moneyIncrease();
});

function moneyIncrease() {
        money++
        five.innerText = money;
    }
