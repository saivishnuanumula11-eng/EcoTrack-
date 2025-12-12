// Simple emission factors (kg CO2 per unit)
const FACTORS = {
    transport: { km: 0.21 },
    energy: { kwh: 0.45 },
    consumption: { kg: 2.5 }
};

function calculate() {
    let type = document.getElementById("type").value;
    let amount = Number(document.getElementById("amount").value);
    let unit = document.getElementById("unit").value;

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount!");
        return;
    }

    let factor = FACTORS[type][unit] || 0;
    let total = (amount * factor).toFixed(2);

    document.getElementById("result").style.display = "block";
    document.getElementById("result").innerHTML =
        "<b>Total CO₂ Emission:</b> " + total + " kg";
}
