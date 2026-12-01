let cookies = 0;
let clickPower = 1;
let upgradeLevel = 0;

const upgradePrices = [
    100, 500, 1000, 2500, 5000,
    10000, 25000, 50000, 100000, 250000
];

const cookieButton = document.getElementById("cookieButton");
const counter = document.getElementById("counter");
const upgradeButton = document.getElementById("upgradeButton");

cookieButton.addEventListener("click", function() {
    cookies += clickPower;
    counter.innerText = cookies;
});

upgradeButton.addEventListener("click", function() {

    if (upgradeLevel >= upgradePrices.length) {
        alert("Alle Upgrades gekauft!");
        return;
    }

    let upgradeCost = upgradePrices[upgradeLevel];

    if (cookies >= upgradeCost) {
        cookies -= upgradeCost;
        clickPower += 1;
        upgradeLevel++;

        counter.innerText = cookies;

        if (upgradeLevel < upgradePrices.length) {
            upgradeButton.innerText =
                "Upgrade – " + upgradePrices[upgradeLevel] + " Cookies";
        } else {
            upgradeButton.innerText = "Alle Upgrades gekauft!";
        }

    } else {
        alert("Nicht genug Cookies!");
    }
});