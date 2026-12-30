// =========================================
// Données de conversion par catégorie
// =========================================
const categories = {
    longueur: {
        units: { m: "Mètre (m)", km: "Kilomètre (km)", cm: "Centimètre (cm)", mi: "Mile (mi)" },
        toBase: { m: 1, km: 1000, cm: 0.01, mi: 1609.344 }
    },
    masse: {
        units: { kg: "Kilogramme (kg)", g: "Gramme (g)", t: "Tonne (t)", lb: "Livre (lb)" },
        toBase: { kg: 1, g: 0.001, t: 1000, lb: 0.453592 }
    },
    temperature: {
        units: { C: "Celsius (°C)", F: "Fahrenheit (°F)", K: "Kelvin (K)" }
    },
    devises: {
        units: { TND: "Dinar Tunisien (TND)", EUR: "Euro (EUR)", USD: "Dollar US (USD)", GBP: "Livre Sterling (GBP)" },
        // Taux indicatifs par rapport à 1 TND
        toBase: { TND: 1, EUR: 3.35, USD: 3.10, GBP: 3.95 }
    }
};

let currentCategory = "longueur";

const tabButtons = document.querySelectorAll(".tab-btn");
const inputValue = document.getElementById("input-value");
const unitFrom = document.getElementById("unit-from");
const unitTo = document.getElementById("unit-to");
const swapBtn = document.getElementById("swap-btn");
const errorMsg = document.getElementById("error-msg");
const resultOutput = document.getElementById("result-output");

function populateSelects(category) {
    const unitKeys = Object.keys(categories[category].units);
    unitFrom.innerHTML = "";
    unitTo.innerHTML = "";

    unitKeys.forEach((key) => {
        const label = categories[category].units[key];
        unitFrom.add(new Option(label, key));
        unitTo.add(new Option(label, key));
    });

    if (unitKeys.length > 1) {
        unitTo.selectedIndex = 1;
    }
}

function convertTemperature(value, from, to) {
    let celsius = value;
    if (from === "F") celsius = (value - 32) * (5 / 9);
    if (from === "K") celsius = value - 273.15;

    if (to === "C") return celsius;
    if (to === "F") return celsius * (9 / 5) + 32;
    if (to === "K") return celsius + 273.15;
    return value;
}

function calculate() {
    const raw = inputValue.value.trim().replace(",", ".");
    errorMsg.textContent = "";

    if (raw === "") {
        resultOutput.textContent = "—";
        return;
    }

    const num = Number(raw);
    if (Number.isNaN(num)) {
        errorMsg.textContent = "Veuillez saisir une valeur numérique valide.";
        resultOutput.textContent = "—";
        return;
    }

    const from = unitFrom.value;
    const to = unitTo.value;
    let result;

    if (currentCategory === "temperature") {
        result = convertTemperature(num, from, to);
    } else {
        const toBase = categories[currentCategory].toBase;
        const valueInBase = num * toBase[from];
        result = valueInBase / toBase[to];
    }

    const rounded = Number(result.toFixed(4));
    resultOutput.textContent = `${num} ${from} = ${rounded} ${to}`;
}

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        populateSelects(currentCategory);
        calculate();
    });
});

inputValue.addEventListener("input", calculate);
unitFrom.addEventListener("change", calculate);
unitTo.addEventListener("change", calculate);

swapBtn.addEventListener("click", () => {
    const temp = unitFrom.value;
    unitFrom.value = unitTo.value;
    unitTo.value = temp;
    calculate();
});

// Initialisation
populateSelects(currentCategory);