async function loadProducts() {
try {
    const response = await fetch(
        "http://localhost:5000/api/products"
    );

    const products = await response.json();

    let output = "";

    products.forEach((product) => {

        output += `
            <div class="card">
                <h3>${product.productName}</h3>
                <p>Category: ${product.category}</p>
                <p>Price: ₹${product.price}</p>
                <p>Quantity: ${product.quantity}</p>
                <p>Farmer: ${product.farmerName}</p>

                <button onclick="buyProduct('${product.productName}', ${product.price})">
                    Buy Now
                </button>
            </div>
        `;

    });

    document.getElementById("productContainer").innerHTML = output;

} catch (error) {

    console.log("Error:", error);

}

}

function buyProduct(productName, price) {
    localStorage.setItem(
    "productName",
    productName
);

localStorage.setItem(
    "price",
    price
);

window.location.href = "order.html";

}

loadProducts();
