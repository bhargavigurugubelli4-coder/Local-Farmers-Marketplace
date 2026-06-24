async function loadProducts() {
try {
const response = await fetch("http://localhost:5000/api/products");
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

                <button onclick="deleteProduct('${product._id}')">
                    Delete
                </button>
            </div>
        `;
    });

    document.getElementById("adminProductList").innerHTML = output;

} catch (error) {
    console.log("Error:", error);
}

}

async function deleteProduct(id) {

const confirmDelete = confirm(
    "Are you sure you want to delete this product?"
);

if (!confirmDelete) {
    return;
}

try {

    const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
            method: "DELETE"
        }
    );

    if (response.ok) {
        alert("Product Deleted Successfully");
        loadProducts();
    } else {
        alert("Delete Failed");
    }

} catch (error) {
    console.log("Error:", error);
    alert("Server Error");
}

}

loadProducts();
