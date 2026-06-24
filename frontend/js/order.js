document.getElementById("productName").value =
localStorage.getItem("productName");

document.getElementById("price").value =
localStorage.getItem("price");

document.getElementById("orderForm")
.addEventListener("submit", async (e) => {
    e.preventDefault();

const quantity =
Number(document.getElementById("quantity").value);

const price =
Number(document.getElementById("price").value);

const order = {

    customerName:
    document.getElementById("customerName").value,

    productName:
    document.getElementById("productName").value,

    quantity: quantity,

    totalPrice:
    quantity * price
};

try {

    const response = await fetch(
        "http://localhost:5000/api/orders/add",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(order)
        }
    );

    if(response.ok){

        alert("Order Placed Successfully");

        window.location.href =
        "products.html";

    }
    else{

        alert("Order Failed");

    }

}
catch(error){

    console.log(error);

    alert("Server Error");

}

});
