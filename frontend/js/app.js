console.log("Local Farmers Marketplace Loaded");

fetch("http://localhost:5000/api/products")
.then(response => response.json())
.then(products => {
    let output = "";

    products.forEach(product => {

        output += `
            <div class="card">
                <h3>${product.productName}</h3>
                <p>Price: ₹${product.price}</p>
                <p>Category: ${product.category}</p>
            </div>
        `;

    });

    const productsDiv = document.getElementById("products");

    if (productsDiv) {
        productsDiv.innerHTML = output;
    }

})
.catch(error => {
    console.log("Error:", error);
});
