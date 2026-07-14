let cart = { itemName: "", price: 0 };

function addToCart(name, price) {
    cart.itemName = name;
    cart.price = price;
    document.getElementById("cart-item").innerText = `${name} - ₹${price}`;
    document.getElementById("cart-total").innerText = `₹${price}`;
    alert(`${name} has been added to your cart!`);
    window.location.href = "#checkout-section";
}

function togglePaymentMethod(method) {
    const qrContainer = document.getElementById("qr-container");
    if (method === "Online") {
        qrContainer.classList.remove("hidden");
    } else {
        qrContainer.classList.add("hidden");
    }
}

async function submitOrderToServer(event) {
    event.preventDefault();

    if (cart.price === 0) {
        alert("Please add a product to your cart first!");
        return;
    }

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const screenshotInput = document.getElementById("screenshot");

    if (paymentMethod === "Online" && screenshotInput.files.length === 0) {
        alert("Please upload the payment screenshot to confirm your online order.");
        return;
    }

    // Creating FormData to send text data along with files (images)
    const formData = new FormData();
    formData.append('name', document.getElementById('custName').value);
    formData.append('phone', document.getElementById('custPhone').value);
    formData.append('address', document.getElementById('custAddress').value);
    formData.append('itemName', cart.itemName);
    formData.append('price', cart.price);
    formData.append('paymentMethod', paymentMethod);
    
    if (paymentMethod === "Online") {
        formData.append('screenshot', screenshotInput.files[0]);
    }

    try {
        const response = await fetch('/api/place-order', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        if (result.success) {
            alert(`🎉 Success! Your Order ID is: ${result.orderId}\nWe have received your order.`);
            document.getElementById("orderForm").reset();
            document.getElementById("qr-container").classList.add("hidden");
            document.getElementById("cart-item").innerText = "No items added yet.";
            document.getElementById("cart-total").innerText = "₹0";
            cart = { itemName: "", price: 0 }; // Reset cart
        } else {
            alert("Something went wrong. Please try again.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server connected nahi hai! Pehle server chalu karein.");
    }
}
