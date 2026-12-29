$(document).ready(function() {

    let products = [
        { id: 1, name: "Headphones", price: 1500, category: "Electronics", icon: "🎧" },
        { id: 2, name: "Smart Watch", price: 3000, category: "Electronics", icon: "⌚" },
        { id: 3, name: "T-Shirt", price: 600, category: "Clothing", icon: "👕" },
        { id: 4, name: "Jacket", price: 2500, category: "Clothing", icon: "🧥" },
        { id: 5, name: "Story Book", price: 400, category: "Books", icon: "📖" },
        { id: 6, name: "Notebook", price: 150, category: "Books", icon: "📓" }
    ];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let filter = "All";

    function displayProducts() {
        let search = $("#searchInput").val().toLowerCase();
        $("#productList").empty();

        products.forEach(function(product) {
            if (filter !== "All" && product.category !== filter) return;
            if (!product.name.toLowerCase().includes(search)) return;

            $("#productList").append(`
                <div class="col-sm-6 col-md-4">
                    <div class="card h-100 shadow-sm text-center p-3">
                        <div class="icon">${product.icon}</div>
                        <h5>${product.name}</h5>
                        <p><span class="badge bg-secondary">${product.category}</span></p>
                        <p>Rs. ${product.price}</p>
                        <button class="btn btn-success addBtn mt-auto" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            `);
        });
    }

    function displayCart() {
        $("#cartList").empty();
        let count = 0;
        let total = 0;

        cart.forEach(function(item) {
            count += item.quantity;
            total += item.price * item.quantity;

            $("#cartList").append(`
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>
                        <button class="btn btn-warning btn-sm minusBtn" data-id="${item.id}">-</button>
                        <button class="btn btn-danger btn-sm removeBtn" data-id="${item.id}">Remove</button>
                    </span>
                </li>
            `);
        });

        $("#count").text(count);
        $("#total").text(total);
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    $("#productList").on("click", ".addBtn", function() {
        let id = $(this).data("id");
        let item = cart.find(c => c.id === id);

        if (item) {
            item.quantity++;
        } else {
            let product = products.find(p => p.id === id);
            cart.push({ id: id, name: product.name, price: product.price, quantity: 1 });
        }

        bootstrap.Toast.getOrCreateInstance("#cartToast").show();
        displayCart();
    });

    $("#cartList").on("click", ".minusBtn", function() {
        let item = cart.find(c => c.id === $(this).data("id"));
        item.quantity--;
        cart = cart.filter(c => c.quantity > 0);
        displayCart();
    });

    $("#cartList").on("click", ".removeBtn", function() {
        let id = $(this).data("id");
        cart = cart.filter(c => c.id !== id);
        displayCart();
    });

    $("#orderBtn").click(function() {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        cart = [];
        displayCart();
        bootstrap.Modal.getOrCreateInstance("#orderModal").show();
    });

    $(".filterBtn").click(function() {
        filter = $(this).data("filter");
        $(".filterBtn").removeClass("btn-success").addClass("btn-light");
        $(this).removeClass("btn-light").addClass("btn-success");
        displayProducts();
    });

    $("#searchInput").on("input", displayProducts);

    displayProducts();
    displayCart();
});
