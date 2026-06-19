// ===== HOME PAGE =====

async function loadProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        displayProducts(data, 8);
    } catch (err) {
        document.getElementById('req').innerHTML = '<p class="text-center text-danger">Failed to load products.</p>';
    }
}

function displayProducts(data, maxCount) {
    const req = document.getElementById('req');
    req.innerHTML = '';

    const items = data.slice(0, maxCount);

    items.forEach(el => {
        const box = document.createElement('div');
        box.className = 'box col-12 col-sm-6 col-md-4 col-lg-3 px-0 position-relative';
        box.innerHTML = `
            <div class="front px-0">
                <div class="card text-start w-100">
                    <img class="img-fluid product-img" src="${el.image}" alt="${el.title}">
                    <div class="card-body">
                        <h5 class="card-title">${el.title}</h5>
                        <span class="my-4 text-muted">${el.category}</span>
                        <p class="fw-bold mt-2">$${el.price}</p>
                    </div>
                </div>
            </div>
            <div class="back d-flex flex-column justify-content-center align-items-center gap-2 position-absolute">
                <button class="btn btn-light fw-semibold"
                    onclick="Cart.addItem('${el.image}', '${el.title.replace(/'/g, "\\'")}', '${el.price}')">
                    Add to Cart
                </button>
                <a href="ProductDetail.html?id=${el.id}" class="btn btn-outline-light btn-sm">View Details</a>
            </div>
        `;
        req.appendChild(box);
    });
}

loadProducts();
