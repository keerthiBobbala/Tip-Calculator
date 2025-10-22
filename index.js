function calculateTip() {
    let billAmount = document.getElementById("billAmount").value;
    let percentageTip = document.getElementById("percentageTip").value;

    if (billAmount === "" || percentageTip === "" || isNaN(billAmount) || isNaN(percentageTip)) {
        document.getElementById("errorMessage").textContent = "Please enter valid inputs";
        return;
    }

    let billAmountParsed = parseFloat(billAmount);
    let percentageTipParsed = parseFloat(percentageTip);

    let calculatedTip = (percentageTipParsed / 100) * billAmountParsed;
    let calculatedTotal = billAmountParsed + calculatedTip;

    document.getElementById("tipAmount").textContent = calculatedTip.toFixed(2);
    document.getElementById("totalAmount").textContent = calculatedTotal.toFixed(2);

    document.getElementById("errorMessage").textContent = "";
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}