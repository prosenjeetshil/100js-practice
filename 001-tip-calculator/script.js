const billInput = document.getElementById("billAmount")
const tipInput = document.getElementById("tipPercentage")
const calButton = document.getElementById("calculate")
const totalSpan = document.getElementById("totalAmount")

function calculateTotal() {
    const billValue = billInput.value;
    const tipValue = tipInput.value;
    const totalValue = billValue * (1 + tipValue / 100);
    totalSpan.innerText = totalValue.toFixed(2)

    console.log(billInput.value)
    console.log(typeof billInput.value)
}

calButton.addEventListener("click", calculateTotal)