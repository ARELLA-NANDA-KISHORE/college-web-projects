let totalPrice = 0;
let itemCount = 0;

function addToCart(price) {
    totalPrice += price;
    itemCount++;

    document.getElementById("total").textContent = totalPrice;
    document.getElementById("items").textContent = itemCount;
}

function checkout() {
    if (itemCount === 0) {
        alert("Your cart is empty!");
    } else {
        alert(`Order placed!\nItems: ${itemCount}\nTotal: ₹${totalPrice}`);
        totalPrice = 0;
        itemCount = 0;
        document.getElementById("total").textContent = 0;
        document.getElementById("items").textContent = 0;
    }
}
