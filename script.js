
const quantities = document.querySelectorAll(".quantity");
const totalDisplay = document.getElementById("total");

function calculateTotal() {
    let total = 0;

    quantities.forEach(item => {
        let quantity = Math.max(0, Number(item.value) || 0);
        total += quantity * Number(item.dataset.price);
    });

    totalDisplay.textContent = total;
}

quantities.forEach(item => {
    item.addEventListener("input", calculateTotal);
});

function placeOrder() {
    let message = "Hello! I want to order:\n";
    let hasItems = false;

    quantities.forEach(item => {
        let quantity = Math.max(0, Number(item.value) || 0);

        if (quantity > 0) {
            let name = item.parentElement.querySelector("h3").textContent;
            let price = Number(item.dataset.price);

            message += `${name} x ${quantity} = ₹${price * quantity}\n`;
            hasItems = true;
        }
    });

    if (!hasItems) {
        alert("Please select an item first!");
        return;
    }

    message += `Total: ₹${totalDisplay.textContent}`;

    alert(message + "\n\nDemo order only. Connect a real ordering service to submit it.");
}
